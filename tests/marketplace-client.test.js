// tests/marketplace-client.test.js
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { effectScope, reactive, ref, toValue } from 'vue'

test('Marketplace reads and writes remain scoped to the caller and selected Store', async t => {
  const user = ref(null)
  const config = reactive({ public: { fireux: { appId: 'interlaken-essen' } } })
  const route = reactive({ fullPath: '/mis' })
  const owner = ref('store A')
  const calls = []
  let answer
  const imports = {
    useRoute: () => route,
    useRuntimeConfig: () => config,
    useAuth: () => ({ user }),
    useNuxtApp: () => ({
      $firebaseFetch(path, options) {
        calls.push({ path, ...options })
        return answer
      },
    }),
  }
  for (const [name, value] of Object.entries(imports)) {
    assert(!Object.hasOwn(globalThis, name))
    globalThis[name] = value
    t.after(() => { delete globalThis[name] })
  }

  const base = '../packages/extensions/fireux-marketplace/src/runtime/marketplace-store/composables/'
  const { useMarketplaceClient } = await import(base + 'useMarketplaceClient.ts')
  const { useMarketplaceCommands } = await import(base + 'useMarketplaceCommands.ts')
  const scope = effectScope()
  t.after(() => scope.stop())
  const actions = scope.run(() => useMarketplaceCommands([owner]))
  const client = scope.run(() => useMarketplaceClient((path, options) => ({
    path: () => toValue(path), enabled: () => toValue(options.enabled),
  })))
  const orders = client.orders('seller', owner)
  const registered = { uid: 'A', isAnonymous: false }
  for (const identity of [null, { uid: 'guest', isAnonymous: true }]) {
    user.value = identity
    assert(!orders.enabled())
    await assert.rejects(actions.patchStore('a', {}), /Sign in/)
  }
  assert.equal(calls.length, 0)
  user.value = registered
  assert(orders.enabled())
  assert.equal(orders.path(), '/api/marketplace/orders?view=seller&storeId=store+A')
  owner.value = ''
  assert(!orders.enabled())
  owner.value = 'a'
  answer = { ok: true, item: { id: 'a' } }
  const input = { name: 'Original' }
  const saved = actions.patchStore('a', input)
  input.name = 'Changed'
  await saved
  assert.equal(calls[0].method, 'PATCH')
  assert.equal(calls[0].path, '/api/marketplace/stores/a')
  assert.equal(calls[0].body.name, 'Original')
  await assert.rejects(actions.patchStore('b', input), /did not match/)
  await assert.rejects(actions.createOrder({ store_id: 'b' }), /did not match/)

  for (const change of [
    () => {
      user.value = { uid: 'B', isAnonymous: false }
      user.value = registered
    },
    () => { owner.value = 'b' },
    () => { route.fullPath = '/mis/stores' },
    () => { config.public.fireux.appId = 'another-app' },
    () => scope.stop(),
  ]) {
    const delayed = Promise.withResolvers()
    answer = delayed.promise
    const current = actions.captureIntent()
    const saving = actions.patchStore('a', input)
    change()
    assert(!current())
    assert(calls.at(-1).signal.aborted)
    delayed.resolve({ ok: true, item: { id: 'a' } })
    await assert.rejects(saving, { name: 'AbortError' })
  }
})
