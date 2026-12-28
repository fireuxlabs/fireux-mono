// tests/firebase.test.js
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import { test } from 'node:test'
import { loadNuxtConfig } from '@nuxt/kit'
import { shallowRef, toRaw, watch } from 'vue'

test('Only participating Apps receive the browser fields of the inherited Firebase target', async t => {
  const originalId = process.env.NUXT_FIREBASE_APP_ID
  process.env.NUXT_FIREBASE_APP_ID = '1:123:web:abcd'
  globalThis.defineNitroPlugin = setup => setup
  globalThis.useRuntimeConfig = event => event.config
  t.after(() => {
    if (originalId === undefined) delete process.env.NUXT_FIREBASE_APP_ID
    else process.env.NUXT_FIREBASE_APP_ID = originalId
    delete globalThis.defineNitroPlugin
    delete globalThis.useRuntimeConfig
  })
  const { default: plugin } = await import('../packages/core/fireux-core/server/plugins/firebase.ts')
  let applyConfig
  plugin({ hooks: { hook(name, apply) {
    assert.equal(name, 'request')
    applyConfig = apply
  } } })

  for (const name of ['fireux', 'misebox', 'buenohost', 'fairtrace', 'granite', 'fireux-blank', 'tenant', 'holzworm']) {
    const enabled = !['fireux-blank', 'tenant', 'holzworm'].includes(name)
    const path = enabled ? name + '/' + name + '-app' : 'fireux/' + name
    const { runtimeConfig: config } = await loadNuxtConfig({ cwd: import.meta.dirname + '/../projects/' + path, dotenv: false })
    const { firebase, public: browser } = config
    assert.equal(!!browser.firebaseClient, enabled)
    if (enabled) {
      assert.equal(firebase.databaseId, name)
      assert.ok(firebase.projectId && firebase.apiKey && firebase.authDomain)
      assert.equal(browser.firebaseClient.appId, '1:123:web:abcd')
    }
    firebase.projectId = 'demo-runtime'
    firebase.privateKey = 'server-only'
    applyConfig({ config })
    if (!enabled) assert.equal(browser.firebaseClient, undefined)
    else assert.deepEqual(browser.firebaseClient, {
      projectId: 'demo-runtime', apiKey: firebase.apiKey, authDomain: firebase.authDomain,
      appId: '1:123:web:abcd', anonymous: true,
    })
  }
})

test('Firebase browser registration and session isolation', async t => {
  const hooks = registerHooks({
    resolve(name, context, next) {
      if (context.parentURL?.endsWith('/plugins/firebase.client.ts') && ['firebase/app', 'firebase/auth', 'vuefire'].includes(name)) {
        return { shortCircuit: true, url: 'data:text/javascript,' + encodeURIComponent(`
          export const initializeApp = globalThis.initializeApp
          export const getAuth = () => globalThis.auth
          export const signInAnonymously = () => { throw Error('Unexpected guest sign-in') }
          export const VueFire = {}, VueFireAuth = () => ({}), useCurrentUser = () => globalThis.user
        `) }
      }
      return next(name, context)
    },
  })
  t.after(() => hooks.deregister())
  const a = { uid: 'A', getIdToken: async () => 'test-token' }
  const user = shallowRef(a)
  const config = { projectId: 'demo-test', apiKey: 'demo-key' }
  const browser = {}
  let dispatched, complete
  const globals = {
    initializeApp: t.mock.fn(() => ({ name: 'test' })),
    user, watch, toRaw, window: { location: { origin: 'http://localhost' } },
    auth: { authStateReady: async () => {}, get currentUser() { return user.value } },
    defineNuxtPlugin: setup => setup,
    useRuntimeConfig: () => ({ public: browser }),
    clearNuxtData: () => {},
    async $fetch(request, options) {
      options.headers = new Headers()
      for (const hook of options.onRequest) await hook({ request, options })
      dispatched(options)
      return new Promise(resolve => { complete = resolve })
    },
  }
  for (const [key, value] of Object.entries(globals)) {
    assert.equal(Object.hasOwn(globalThis, key), false)
    globalThis[key] = value
    t.after(() => { delete globalThis[key] })
  }
  const { default: plugin } = await import('../packages/core/fireux-core/app/plugins/firebase.client.ts')
  const start = () => plugin({ vueApp: { use() {} } })
  await t.test('Opt-out skips Firebase and invalid Web App IDs fail before SDK startup', async () => {
    assert.deepEqual(await start(), {})
    for (const appId of [undefined, null, '', ' ', 123, 'misebox-app', '1:123:ios:abcd', '1:123:web:']) {
      browser.firebaseClient = { ...config, appId }
      await assert.rejects(start(), /Invalid Firebase Web App ID/)
    }
    assert.equal(globals.initializeApp.mock.callCount(), 0)
  })
  browser.firebaseClient = { ...config, appId: '1:123:web:abcd' }
  const { provide } = await start()
  assert.equal(globals.initializeApp.mock.callCount(), 1)
  assert.equal(globals.initializeApp.mock.calls[0].arguments[0].appId, '1:123:web:abcd')
  for (const method of ['GET', 'POST', 'PATCH']) {
    const ready = new Promise(resolve => { dispatched = resolve })
    const response = provide.firebaseFetch('/api/test', { method, onRequest: () => {} })
    const options = await ready
    assert.equal(options.headers.get('Authorization'), 'Bearer test-token')
    assert.equal(options.redirect, 'error')
    user.value = { uid: 'B' }
    user.value = a
    assert.equal(options.signal.aborted, true)
    complete({ stale: true })
    await assert.rejects(response, { name: 'AbortError' })
  }
})
