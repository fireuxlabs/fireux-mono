// packages/core/fireux-core/app/plugins/firebase.client.ts
import { initializeApp, type FirebaseOptions } from 'firebase/app'
import { getAuth, signInAnonymously } from 'firebase/auth'
import { useCurrentUser, VueFire, VueFireAuth } from 'vuefire'

export default defineNuxtPlugin(async ({ vueApp }) => {
  const { firebaseClient: config } = useRuntimeConfig().public as {
    firebaseClient?: FirebaseOptions & { databaseId: string }
  }
  if (!config) return {}

  const { databaseId, ...options } = config
  if (typeof options.projectId !== 'string' || !options.projectId.trim() ||
      typeof options.apiKey !== 'string' || !options.apiKey.trim()) {
    throw new Error('Firebase browser project and API key are required')
  }

  // VueFire's Auth listener resolves the default App outside component setup.
  const app = initializeApp(options)
  vueApp.use(VueFire, { firebaseApp: app, modules: [VueFireAuth()] })
  const auth = getAuth(app)
  const user = useCurrentUser(app.name)

  await auth.authStateReady()
  if (!auth.currentUser) {
    try {
      await signInAnonymously(auth)
    } catch {
      useToast().add({ title: 'Could not start a guest session. Reload to retry.', color: 'error' })
    }
  }

  const firebaseFetch = $fetch.create({
    retry: 0,
    redirect: 'error',
    async onRequest({ request, options }) {
      const origin = window.location.origin
      if (typeof request !== 'string' || !request.startsWith('/api/') ||
        new URL(options.baseURL || '/', origin).origin !== origin) {
        throw new Error('Firebase credentials require a local API route')
      }
      // Firebase Auth can change before VueFire publishes the new user.
      const account = toRaw(user.value)
      if (!account || auth.currentUser !== account) throw createError({ statusCode: 401, statusMessage: 'Sign-in required' })

      options.signal?.throwIfAborted()
      const token = await account.getIdToken()
      options.signal?.throwIfAborted()
      if (auth.currentUser !== account) throw new DOMException('Account changed', 'AbortError')

      options.headers.set('Authorization', `Bearer ${token}`)
    },
  })

  return { provide: { firebaseFetch } }
})
