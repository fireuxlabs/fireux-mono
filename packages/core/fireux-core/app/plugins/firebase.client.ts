// packages/core/fireux-core/app/plugins/firebase.client.ts
import { initializeApp, type FirebaseOptions } from 'firebase/app'
import { getAuth, signInAnonymously } from 'firebase/auth'
import { useCurrentUser, VueFire, VueFireAuth } from 'vuefire'

export default defineNuxtPlugin(async ({ vueApp }) => {
  const { firebaseClient: config } = useRuntimeConfig().public as {
    firebaseClient?: FirebaseOptions & { anonymous: boolean }
  }
  if (!config) return {}

  const { projectId, apiKey, authDomain, appId, anonymous } = config
  if (typeof projectId !== 'string' || !projectId.trim() ||
      typeof apiKey !== 'string' || !apiKey.trim()) {
    throw new Error('Firebase browser project and API key are required')
  }

  if (appId !== undefined && appId !== '' && (typeof appId !== 'string' || !/^\d+:\d+:web:[\w-]+$/.test(appId))) {
    throw new Error('Invalid Firebase Web App ID')
  }

  // VueFire's Auth listener resolves the default App outside component setup.
  const app = initializeApp({ projectId, apiKey, authDomain, appId: appId || undefined })
  vueApp.use(VueFire, { firebaseApp: app, modules: [VueFireAuth()] })
  const auth = getAuth(app)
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

  const firebaseFetch = (async (request: string, options: NonNullable<Parameters<typeof $fetch>[1]> = {}) => {
    const account = toRaw(user.value)
    if (!account || auth.currentUser !== account) throw createError({ statusCode: 401, statusMessage: 'Sign-in required' })

    const signal = options.signal ? AbortSignal.any([session.signal, options.signal]) : session.signal
    function check() {
      signal.throwIfAborted()
      if (auth.currentUser !== account) throw new DOMException('Account changed', 'AbortError')
    }

    // Run last so caller hooks cannot replace authentication or redirect credentials.
    const authorize: UseFetchAddonOptions['onRequest'][number] = async ({ request, options }) => {
      const { origin } = window.location
      if (typeof request !== 'string' || !request.startsWith('/api/') ||
        !new URL(request, origin).pathname.startsWith('/api/') ||
        new URL(options.baseURL || '/', origin).href !== origin + '/') {
        throw new Error('Firebase credentials require a local API route')
      }
      check()
      const token = await account.getIdToken()
      check()
      options.signal = signal
      options.retry = 0
      options.redirect = 'error'
      options.headers = new Headers(options.headers)
      options.headers.set('Authorization', `Bearer ${token}`)
    }

    check()
    try {
      return await $fetch(request, {
        ...options,
        signal,
        onRequest: [options.onRequest ?? [], authorize].flat(),
        onResponse: [check, options.onResponse ?? []].flat(),
        onResponseError: [check, options.onResponseError ?? []].flat(),
        onRequestError: [check, options.onRequestError ?? []].flat(),
      })
    } finally {
      check()
    }
  }) as typeof $fetch

  return { provide: { firebaseFetch, firebaseReads: { user, keys: firebaseKeys } } }
})
