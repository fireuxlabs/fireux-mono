// tests/firebase.test.js
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import { test } from 'node:test'
import { loadNuxtConfig } from '@nuxt/kit'
import { shallowRef, toRaw, watch } from 'vue'

test('Only participating Apps receive the browser fields of the inherited Firebase target', async t => {
  const originalId = process.env.NUXT_FIREBASE_APP_ID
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

  const participating = ['fireux', 'misebox', 'buenohost', 'fairtrace', 'granite']
  const load = async path => (await loadNuxtConfig({
    cwd: import.meta.dirname + '/../projects/' + path, dotenv: false,
  })).runtimeConfig
  for (const [index, name] of participating.entries()) {
    const appId = '1:123:web:abcd' + index
    process.env.NUXT_FIREBASE_APP_ID = appId
    const config = await load(name + '/' + name + '-app')
    const { firebase, public: browser } = config
    assert.equal(firebase.databaseId, name)
    assert.ok(firebase.projectId && firebase.apiKey && firebase.authDomain)
    assert.equal(browser.fireux.appId, name + '-app')
    firebase.projectId = 'demo-runtime'
    firebase.databaseId = 'private-database'
    firebase.privateKey = 'server-only'
    applyConfig({ config })
    assert.deepEqual(browser.firebaseClient, {
      projectId: 'demo-runtime', apiKey: firebase.apiKey, authDomain: firebase.authDomain,
      appId, anonymous: true,
    })
  }
  for (const path of [
    'fireux/fireux-blank', 'fireux/tenant', 'fireux/holzworm',
    'slap/interlaken-bike-tours', 'slap/swiss-alpine-guides',
  ]) {
    const config = await load(path)
    assert.ok(!config.firebase?.projectId && !config.firebase?.databaseId)
    applyConfig({ config })
    assert.equal(config.public.firebaseClient, undefined)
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
      assert.equal(request, '/api/test')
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
  await t.test('Opt-out skips Firebase and invalid browser settings fail before SDK startup', async () => {
    assert.deepEqual(await start(), {})
    for (const invalid of [{ projectId: 'demo/test' }, { apiKey: ' ' }, { authDomain: 'https://invalid.example' }]) {
      browser.firebaseClient = { ...config, appId: '1:123:web:abcd', ...invalid }
      await assert.rejects(start(), /Invalid Firebase browser configuration/)
    }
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
  const send = provide.firebaseFetch
  for (const path of ['https://other.invalid/api/test', '//other.invalid/api/test', '/api/%2e%2e/account']) {
    await assert.rejects(send(path), /local API route/)
  }
  await assert.rejects(send('/api/test', { baseURL: 'https://other.invalid' }), /local API route/)
  await assert.rejects(send('/api/test', { method: 'PUT' }), /local API route/)

  for (const method of ['GET', 'POST', 'PATCH', 'DELETE']) {
    const ready = new Promise(resolve => { dispatched = resolve })
    const body = method === 'GET' || method === 'DELETE' ? undefined : { name: 'example' }
    const response = send('/api/test', {
      method, body, headers: { Authorization: 'wrong' }, redirect: 'follow', retry: 2,
      onRequest: assert.fail, onResponse: assert.fail, onRequestError: assert.fail, onResponseError: assert.fail,
    })
    const options = await ready
    assert.equal(options.method, method)
    assert.equal(options.body, body)
    assert.equal(new Headers(options.headers).get('Authorization'), 'Bearer test-token')
    assert.equal(options.redirect, 'error')
    assert.equal(options.retry, 0)
    assert.ok(!Object.keys(options).some(key => key.startsWith('on')))
    user.value = { uid: 'B' }
    user.value = a
    assert.equal(options.signal.aborted, true)
    complete({ stale: true })
    await assert.rejects(response, { name: 'AbortError' })
  }

  const token = Promise.withResolvers()
  a.getIdToken = () => token.promise
  dispatched = t.mock.fn()
  const caller = new AbortController()
  const pending = send('/api/test', { signal: caller.signal })
  caller.abort()
  token.resolve('too-late')
  await assert.rejects(pending, { name: 'AbortError' })
  assert.equal(dispatched.mock.callCount(), 0)
})
