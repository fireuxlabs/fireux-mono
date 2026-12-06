// packages/core/fireux-core/app/plugins/firebase.client.ts
import { getAuth } from 'firebase/auth'
import { useCurrentUser, VueFire, VueFireAuth } from 'vuefire'
import { getFirebaseClientApp, type FirebaseClientConfig } from '../utils/firebase-client'

export default defineNuxtPlugin(({ vueApp }) => {
  const { firebaseClient: config } = useRuntimeConfig().public as { firebaseClient?: FirebaseClientConfig }
  if (!config) return

  const { databaseId, ...options } = config
  const app = getFirebaseClientApp(options)
  vueApp.use(VueFire, { firebaseApp: app, modules: [VueFireAuth()] })
  const auth = getAuth(app)
  const user = useCurrentUser(app.name)

  const firebaseFetch = $fetch.create({
    retry: 0,
    redirect: 'error',
    async onRequest({ request, options }) {
      const origin = window.location.origin
      if (typeof request !== 'string' || !request.startsWith('/api/') ||
        new URL(options.baseURL || '/', origin).origin !== origin) {
        throw new Error('Firebase credentials require a local API route')
      }
      const account = user.value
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
