// packages/core/fireux-core/app/composables/useAuth.ts
import { triggerRef } from 'vue'
import { linkWithPopup, reload, signInAnonymously as firebaseSignInAnonymously, type AuthProvider } from 'firebase/auth'
import {
  useCurrentUser,
  useFirebaseAuth,
  useIsCurrentUserLoaded,
} from 'vuefire'

export function useAuth() {
  const auth = import.meta.client && useRuntimeConfig().public.firebaseClient
    ? useFirebaseAuth()
    : null

  const user = auth ? useCurrentUser() : ref(null)
  const ready = auth ? useIsCurrentUserLoaded() : ref(false)
  const uid = computed(() => user.value?.uid)

  async function signInAnonymously(signal?: AbortSignal) {
    if (!auth) return

    await auth.authStateReady()

    const start = async () => {
      if (!signal?.aborted && !auth.currentUser) await firebaseSignInAnonymously(auth)
    }

    // Linked tabs receive the winning session through Firebase persistence.
    if (!navigator.locks) return start()
    await navigator.locks.request(`firebase:guest:${auth.app.options.appId}`, { ifAvailable: true }, async (lock) => {
      if (lock) await start()
    })
  }

  async function linkGuest(provider: AuthProvider) {
    const guest = auth?.currentUser
    if (!auth || !guest?.isAnonymous || guest.uid !== uid.value) {
      throw new Error('Guest session unavailable')
    }

    try {
      await linkWithPopup(guest, provider)
    } catch (cause) {
      const code = (cause as { code?: string }).code
      if (auth.currentUser !== guest || (code !== 'auth/network-request-failed' && code !== 'auth/provider-already-linked')) {
        throw cause
      }
      // Firebase may have committed the link before the response was lost.
      await reload(guest)
      if (!guest.providerData.some(entry => entry.providerId === provider.providerId)) throw cause
    }

    if (auth.currentUser !== guest || guest.isAnonymous) throw new Error('Account changed')
    // Linking mutates the existing Firebase User. VueFire can retain the same ref value.
    triggerRef(user)
    await guest.getIdToken(true)
    if (auth.currentUser !== guest) throw new Error('Account changed')
  }

  return { user, ready, uid, signInAnonymously, linkGuest }
}
