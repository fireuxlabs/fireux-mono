// tools/ide/nuxt-protected-acquisition.test.mjs
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import test from 'node:test'
import {
  computed,
  createRenderer,
  defineComponent,
  h,
  nextTick,
  ref,
  shallowReactive,
} from 'vue'
import { useAppUser } from '../../packages/core/fireux-core/entities/AppUser/composables/useAppUser.ts'

const nuxt = new URL('./dist/app/', import.meta.resolve('nuxt/package.json'))
const modules = {
  config: `
    export const asyncDataDefaults = { deep: false }, fetchDefaults = {}
    export const granularCachedData = true, purgeCachedData = true, pendingWhenIdle = false
    export const stripNeverHydratedData = false, tracingChannelNuxt = false, vapor = false
    export const alwaysRunFetchOnKeyChange = false, routeTypedFetch = false
  `,
  fetch:
    'export const $fetch = () => { throw new Error("Expected the authenticated transport") }',
  nuxt: 'export const useNuxtApp = () => globalThis.protectedReadTestApp',
  clientOnly: 'export const clientOnlySymbol = Symbol.for("nuxt:client-only")',
  ssr: 'export const useRequestFetch = () => { throw new Error("Unexpected server fetch") }',
}

function moduleSource(source) {
  return {
    url: `data:text/javascript,${encodeURIComponent(source)}`,
    shortCircuit: true,
  }
}

// Load the pinned Nuxt implementation with its usual client flags and only
// the runtime bindings normally supplied by a compiled Nuxt application.
const hooks = registerHooks({
  resolve(specifier, context, nextResolve) {
    if (context.parentURL?.startsWith(nuxt.href)) {
      if (specifier === '#build/nuxt.config.mjs')
        return moduleSource(modules.config)
      if (specifier === '#build/fetch') return moduleSource(modules.fetch)
      if (specifier === '../nuxt.js') return moduleSource(modules.nuxt)
      if (specifier === '../components/client-only.js')
        return moduleSource(modules.clientOnly)
      if (specifier === './ssr.js') return moduleSource(modules.ssr)
      if (
        specifier === './error.js' &&
        context.parentURL.endsWith('/asyncData.js')
      )
        return moduleSource('')
    }
    return nextResolve(specifier, context)
  },
  load(url, context, nextLoad) {
    const result = nextLoad(url, context)
    if (url.startsWith(nuxt.href) && /\/(asyncData|fetch)\.js$/.test(url)) {
      return {
        ...result,
        source: Buffer.from(result.source)
          .toString()
          .replaceAll('import.meta.client', 'true')
          .replaceAll('import.meta.server', 'false'),
      }
    }
    return result
  },
})
const { useAsyncData } = await import(new URL('composables/asyncData.js', nuxt).href)
hooks.deregister()

test('AppUser acquires existing membership or creates it once for the current UID', async (t) => {
  const appId = 'test-app'
  const account = ref('account-a')
  const requests = []
  const consumers = []
  const payload = { data: {}, _errors: shallowReactive({}) }
  const membership = (uid, myWorkspaces = []) => ({ uid, appId, myWorkspaces })
  const nuxtApp = {
    _asyncData: shallowReactive({}),
    _asyncDataPromises: {},
    payload,
    static: { data: {} },
    hook: () => () => {},
    $firebaseFetch: (path, options) => new Promise((resolve, reject) => {
      requests.push({ path, uid: account.value, ...options, resolve, reject })
    }),
  }
  const globals = {
    protectedReadTestApp: nuxtApp,
    useNuxtApp: () => nuxtApp,
    useRuntimeConfig: () => ({ public: { fireux: { appId } } }),
    useAuth: () => ({ uid: account }),
    useAsyncData,
    computed,
  }
  Object.assign(globalThis, globals)
  t.after(() => {
    for (const name of Object.keys(globals)) delete globalThis[name]
  })

  const consumer = defineComponent({
    setup() {
      const before = requests.length
      const appUser = useAppUser()
      assert.equal(requests.length, before)
      const appUserDetail = appUser.detail()
      consumers.push(appUserDetail)
      return () => h('span', appUserDetail.data.value?.uid)
    },
  })
  const root = defineComponent({
    setup: () => () => h('main', [h(consumer), h(consumer)]),
  })
  const { createApp } = createRenderer({
    createElement: () => ({}),
    insert() {},
    remove() {},
    setElementText() {},
    patchProp() {},
    parentNode: () => ({}),
    nextSibling: () => null,
  })
  const app = createApp(root)
  app.mount({})
  t.after(() => app.unmount())

  const [primary, secondary] = consumers
  const request = (index, method, uid) => {
    const entry = requests[index]
    assert.equal(entry.path, '/api/app-user')
    assert.equal(entry.method ?? 'GET', method)
    assert.equal(entry.uid, uid)
    return entry
  }
  const settle = () => new Promise(resolve => setImmediate(resolve))
  const missing = Object.assign(new Error('Missing membership'), {
    statusCode: 404,
    data: { data: { code: 'APP_MEMBERSHIP_NOT_FOUND' } },
  })

  assert.equal(requests.length, 1)
  const existing = membership('account-a', [{ type: 'kitchen', id: 'existing' }])
  request(0, 'GET', 'account-a').resolve(existing)
  await settle()
  assert.deepEqual(secondary.data.value, existing)
  assert.equal(requests.length, 1)

  const staleRefresh = primary.refresh()
  const stale = request(1, 'GET', 'account-a')
  account.value = 'account-b'
  await nextTick()
  assert.equal(stale.signal.aborted, true)
  stale.reject(missing)
  await staleRefresh
  assert.equal(primary.data.value, undefined)
  assert.equal(requests.length, 3)

  request(2, 'GET', 'account-b').reject(missing)
  await settle()
  const create = request(3, 'POST', 'account-b')
  create.resolve(membership('account-b'))
  await settle()
  assert.deepEqual(primary.data.value, membership('account-b'))
  assert.deepEqual(secondary.data.value, membership('account-b'))
  assert.deepEqual(payload.data, {})
  assert.equal(requests.length, 4)

  const next = primary.refresh()
  request(4, 'GET', 'account-b').reject(missing)
  await settle()
  const pendingCreate = request(5, 'POST', 'account-b')
  account.value = undefined
  await nextTick()
  assert.equal(pendingCreate.signal.aborted, true)
  pendingCreate.resolve(membership('account-b'))
  await next
  assert.equal(primary.data.value, undefined)
  assert.equal(primary.error.value, undefined)
  assert.equal(primary.status.value, 'idle')

  account.value = 'account-c'
  await nextTick()
  request(6, 'GET', 'account-c').reject(Object.assign(new Error('App unavailable'), { statusCode: 404 }))
  await settle()
  assert.equal(primary.error.value?.statusCode, 404)
  assert.equal(requests.length, 7)
})
