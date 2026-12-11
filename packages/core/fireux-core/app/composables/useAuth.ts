// packages/core/fireux-core/app/composables/useAuth.ts
import { signInAnonymously as firebaseSignInAnonymously } from 'firebase/auth'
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

  async function signInAnonymously() {
    if (!auth) return

    await auth.authStateReady()

    if (!auth.currentUser) return firebaseSignInAnonymously(auth)
  }

  return { user, ready, uid, signInAnonymously }
}
