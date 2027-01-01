// packages/core/fireux-core/app/plugins/firebase.client.ts
import type { FetchResult, TypedFetchOptions } from 'nuxt/app'
import { initializeApp, type FirebaseOptions } from 'firebase/app'
import { connectAuthEmulator, getAuth, signInAnonymously } from 'firebase/auth'
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore'
import { useCurrentUser, VueFire, VueFireAuth } from 'vuefire'

export default defineNuxtPlugin(async ({ vueApp }) => {
  const { firebaseClient: config } = useRuntimeConfig().public as {
    firebaseClient?: FirebaseOptions & { anonymous: boolean; databaseId?: string; authEmulator?: string; firestoreEmulator?: string }
  }
  if (!config) return {}

  const { projectId, apiKey, authDomain, appId, anonymous, databaseId } = config
  const fields = [projectId, apiKey]
  if (authDomain !== undefined) fields.push(authDomain)
  if (fields.some(value => typeof value !== 'string' || !/^[^\s/\\?#]+$/.test(value))) {
    throw new Error('Invalid Firebase browser configuration')
  }

  if (typeof appId !== 'string' || !/^\d+:\d+:web:[\w-]+$/.test(appId)) {
    throw new Error('Invalid Firebase Web App ID')
  }

  // VueFire's Auth listener resolves the default App outside component setup.
  const app = initializeApp({ projectId, apiKey, authDomain, appId })
  const firestore = databaseId && databaseId !== '(default)' ? getFirestore(app, databaseId) : undefined
  if (firestore && config.firestoreEmulator) {
    const [host, port] = config.firestoreEmulator.split(':')
    connectFirestoreEmulator(firestore, host!, Number(port))
  }
  const auth = getAuth(app)
  if (config.authEmulator) connectAuthEmulator(auth, config.authEmulator)
  vueApp.use(VueFire, { firebaseApp: app, modules: [VueFireAuth()] })
  const user = useCurrentUser(app.name)

  await auth.authStateReady()
  if (anonymous === true && !auth.currentUser) {
    try {
      await signInAnonymously(auth)
    } catch {
      useToast().add({ title: 'Could not start a guest session. Reload to retry.', color: 'error' })
    }
  }

  const firebaseKeys = new Set<string>()
  let session = new AbortController()
  watch(() => toRaw(user.value), () => {
    session.abort()
    session = new AbortController()
    // Non-serialized reads can still have other mounted Nuxt cache subscribers.
    clearNuxtData([...firebaseKeys])
    firebaseKeys.clear()
  }, { flush: 'sync' })

  async function firebaseFetch<R extends `/api/${string}`, M extends 'GET' | 'POST' | 'PATCH' | 'DELETE' = 'GET'>(
    request: R, options: Pick<TypedFetchOptions<R, M>, 'body' | 'signal'> & { method?: M } = {},
  ) {
    const { method = 'GET', body, signal: caller } = options
    if (typeof request !== 'string' || !request.startsWith('/api/') ||
      !new URL(request, window.location.origin).pathname.startsWith('/api/') ||
      ('baseURL' in options && options.baseURL && options.baseURL !== '/') ||
      !['GET', 'POST', 'PATCH', 'DELETE'].includes(method)) {
      throw new Error('Firebase credentials require a local API route')
    }
    const account = toRaw(user.value)
    if (!account || auth.currentUser !== account) throw createError({ statusCode: 401, statusMessage: 'Sign-in required' })

    const signal = caller ? AbortSignal.any([session.signal, caller]) : session.signal
    function check() {
      signal.throwIfAborted()
      if (auth.currentUser !== account) throw new DOMException('Account changed', 'AbortError')
    }

    check()
    try {
      const token = await account.getIdToken()
      check()
      return await $fetch<FetchResult<R, M>>(request, {
        method, body, signal, retry: 0, redirect: 'error', baseURL: '/',
        headers: { Authorization: `Bearer ${token}` },
      })
    } finally {
      check()
    }
  }

  return { provide: { firestore, firebaseFetch, firebaseReads: { user, keys: firebaseKeys } } }
})
