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
  onScopeDispose,
  ref,
  shallowReactive,
  watch,
} from 'vue'
import { useAppUser } from '../../packages/core/fireux-core/entities/AppUser/composables/useAppUser.ts'
import { useUser } from '../../packages/core/fireux-core/entities/User/composables/useUser.ts'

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
const nativeModule = await import(new URL('composables/fetch.js', nuxt).href)
const nativeUseFetch = nativeModule.useFetch
assert.equal(
  typeof nativeUseFetch,
  'function',
  Object.keys(nativeModule).join(',')
)
hooks.deregister()

for (const [kind, useEntity, missingCode] of [
  ['user', useUser, 'USER_PROFILE_NOT_FOUND'],
  ['app-user', useAppUser, 'APP_MEMBERSHIP_NOT_FOUND'],
]) {
  test(`native ${kind} acquires once per account, cancels old work, and shares refreshes`, async (t) => {
    const appId = 'test-app'
    const account = ref('account-a')
    const requests = []
    const consumers = new Map()
    let read
    const payload = { data: {}, _errors: shallowReactive({}) }
    const response = (uid, marker) => kind === 'user' ? { id: uid, marker } : { uid, appId, marker }
    const nuxtApp = {
      _asyncData: shallowReactive({}),
      _asyncDataPromises: {},
      payload,
      static: { data: {} },
      hook: () => () => {},
      $firebaseFetch: (request, options) => new Promise((resolve, reject) => {
        requests.push({ account: account.value, request, ...options, resolve, reject })
      }),
    }
    const globals = {
      protectedReadTestApp: nuxtApp,
      useNuxtApp: () => nuxtApp,
      useRuntimeConfig: () => ({ public: { fireux: { appId } } }),
      useAuth: () => ({ uid: account }),
      useFetch(...args) {
        read = nativeUseFetch(...args)
        return read
      },
      computed,
      onScopeDispose,
      ref,
      watch,
    }
    Object.assign(globalThis, globals)
    t.after(() => {
      for (const name of Object.keys(globals)) delete globalThis[name]
    })

    const consumer = defineComponent({
      props: { name: String },
      setup(props) {
        const entity = useEntity()
        consumers.set(props.name, entity)
        return () => h('span', entity.detail.data.value?.marker)
      },
    })
    const root = defineComponent({
      setup: () => () => h('main', [
        h(consumer, { name: 'primary' }),
        h(consumer, { name: 'secondary' }),
      ]),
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

    const primary = consumers.get('primary')
    const secondary = consumers.get('secondary')
    const request = (index, path, uid) => {
      assert.equal(requests[index].request, `/api/${kind}/${path}`)
      assert.equal(requests[index].account, uid)
      return requests[index]
    }
    const submit = entity => kind === 'user' ? entity.create({
      displayName: 'Account B',
      handle: 'account-b',
      acceptedTerms: true,
      acknowledgedPrivacy: true,
    }) : entity.join()
    const missing = Object.assign(new Error('Missing identity'), {
      statusCode: 404,
      data: { data: { code: missingCode, creationAvailable: true } },
    })

    assert.equal(requests.length, 1)
    const initialRead = read
    request(0, 'detail', 'account-a').resolve(response('account-a', 'initial'))
    await initialRead
    assert.deepEqual(secondary.detail.data.value, response('account-a', 'initial'))

    const staleRefresh = initialRead.refresh()
    const staleRequest = request(1, 'detail', 'account-a')
    account.value = 'account-b'
    await nextTick()
    assert.equal(staleRequest.signal.aborted, true)
    assert.equal(requests.length, 3)
    staleRequest.resolve(response('account-a', 'stale'))
    await staleRefresh
    assert.equal(primary.detail.data.value, undefined)

    request(2, 'detail', 'account-b').reject(missing)
    await new Promise(resolve => setImmediate(resolve))
    assert.equal(primary.detail.missing.value, true)
    assert.equal(secondary.detail.missing.value, true)

    const creation = submit(primary)
    const post = request(3, 'create', 'account-b')
    assert.equal(post.method, 'POST')
    if (kind === 'user') {
      assert.equal(post.body.display_name, 'Account B')
      assert.equal(post.body.handle, 'account-b')
      assert.ok(post.body.terms_version)
      assert.ok(post.body.privacy_version)
    }
    post.resolve({})
    await new Promise(resolve => setImmediate(resolve))
    request(4, 'detail', 'account-b').resolve(response('account-b', 'created'))
    await creation
    assert.deepEqual(secondary.detail.data.value, response('account-b', 'created'))
    assert.deepEqual(payload.data, {})

    const missingAgain = read.refresh()
    request(5, 'detail', 'account-b').reject(missing)
    await missingAgain
    const cancelled = submit(primary)
    const pending = request(6, 'create', 'account-b')
    account.value = undefined
    await nextTick()
    assert.equal(pending.signal.aborted, true)
    pending.resolve({})
    await cancelled
    assert.equal(primary.detail.data.value, undefined)
    assert.equal(primary.detail.error.value, undefined)
    assert.equal(primary.detail.status.value, 'idle')
    assert.equal(requests.length, 7)

    const available = kind === 'user' ? primary.detail.canCreate : primary.detail.canJoin
    account.value = 'anonymous-account'
    request(7, 'detail', 'anonymous-account').reject(Object.assign(new Error('Missing identity'), {
      statusCode: 404,
      data: { data: { code: missingCode, creationAvailable: false } },
    }))
    await new Promise(resolve => setImmediate(resolve))
    assert.equal(primary.detail.missing.value, true)
    assert.equal(available.value, false)

    const failedRead = read.refresh()
    request(8, 'detail', 'anonymous-account').reject(Object.assign(new Error('Unexpected error'), { statusCode: 500 }))
    await failedRead
    assert.equal(primary.detail.status.value, 'error')
    assert.equal(primary.detail.error.value?.statusCode, 500)
    assert.equal(primary.detail.missing.value, false)
    assert.equal(available.value, false)
  })
}
