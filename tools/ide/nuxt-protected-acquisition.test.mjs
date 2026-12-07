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
} from 'vue'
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

test('the native User read shares data within an account and drops a late response after remount', async (t) => {
  const account = ref('account-a')
  const requests = []
  const status = new Map()
  const reads = new Map()
  const payload = { data: {}, _errors: shallowReactive({}) }
  const $firebaseFetch = (request, { signal }) =>
    new Promise((resolve) => {
      requests.push({ account: account.value, request, signal, resolve })
    })
  const nuxtApp = {
    _asyncData: shallowReactive({}),
    _asyncDataPromises: {},
    payload,
    static: { data: {} },
    hook: () => () => {},
    $firebaseFetch,
  }
  const globals = {
    protectedReadTestApp: nuxtApp,
    useNuxtApp: () => nuxtApp,
    useAuth: () => ({ accountId: account }),
    useFetch(...args) {
      const read = nativeUseFetch(...args)
      reads.set(account.value, read)
      return read
    },
    computed,
    onScopeDispose,
    ref,
  }
  Object.assign(globalThis, globals)
  t.after(() => {
    for (const name of Object.keys(globals)) delete globalThis[name]
  })

  const consumer = defineComponent({
    props: { name: String },
    setup(props) {
      const read = useUser()
      status.set(`${account.value}:${props.name}`, read)
      return () => h('span', read.data.value?.id)
    },
  })
  const root = defineComponent({
    setup: () => () =>
      h('main', { key: account.value }, [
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

  assert.equal(requests.length, 1)
  assert.equal(requests[0].account, 'account-a')
  assert.equal(requests[0].request, '/api/user/detail')
  const initialRead = reads.get('account-a')
  requests[0].resolve({ id: 'initial-private-a' })
  await initialRead
  assert.equal(
    status.get('account-a:secondary').data.value?.id,
    'initial-private-a'
  )
  assert.deepEqual(payload.data, {})

  const staleRefresh = initialRead.refresh()
  assert.equal(requests[1].account, 'account-a')
  assert.equal(requests[1].signal.aborted, false)
  account.value = 'account-b'
  await nextTick()
  assert.equal(requests[1].signal.aborted, true)
  assert.equal(requests.length, 3)
  assert.equal(requests[2].account, 'account-b')
  const currentRead = status.get('account-b:primary')
  assert.equal(currentRead.data.value, undefined)
  requests[1].resolve({ id: 'late-private-a' })
  await staleRefresh
  assert.equal(currentRead.data.value, undefined)
  requests[2].resolve({ id: 'current-private-b' })
  await reads.get('account-b')
  assert.deepEqual(currentRead.data.value, { id: 'current-private-b' })
  assert.deepEqual(
    status.get('account-b:secondary').data.value,
    currentRead.data.value
  )
  assert.equal(status.get('account-a:primary').data.value, undefined)
  assert.deepEqual(payload.data, {})

  const creation = currentRead.create({
    displayName: 'Account B',
    handle: 'account-b',
    acceptedTerms: true,
    acknowledgedPrivacy: true,
  })
  assert.equal(requests[3].request, '/api/user/create')
  account.value = undefined
  await nextTick()
  assert.equal(requests[3].signal.aborted, true)
  requests[3].resolve({ id: 'account-b' })
  await creation
  assert.equal(status.get('undefined:primary').data.value, undefined)
  assert.equal(requests.length, 4)
})
