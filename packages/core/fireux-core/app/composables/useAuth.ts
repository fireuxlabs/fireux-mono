// packages/core/fireux-core/app/composables/useAuth.ts
import { signInWithPopup, signOut as firebaseSignOut, type AuthProvider } from 'firebase/auth'
import { useCurrentUser, useFirebaseAuth, useIsCurrentUserLoaded } from 'vuefire'
import { useLegacyAuth } from '../legacy-auth'

export { provideAuth } from '../legacy-auth'

export function useAuth() {
  if (!useRuntimeConfig().public.firebaseClient) return useLegacyAuth()

  const auth = import.meta.client ? useFirebaseAuth() : null
  const current = auth ? useCurrentUser() : undefined
  const user = computed(() => current?.value ?? null)
  const ready = auth ? useIsCurrentUserLoaded() : ref(false)
  const busy = useState('fireux-auth-busy', () => false)
  const error = useState('fireux-auth-error', () => '')

  async function run(action: () => Promise<unknown>, message: string) {
    if (!ready.value || busy.value) return

    busy.value = true
    error.value = ''
    try {
      await action()
    } catch {
      error.value = message
    } finally {
      busy.value = false
    }
  }

  async function signIn(provider: AuthProvider) {
    if (auth && !user.value) return run(() => signInWithPopup(auth, provider), 'Could not sign in.')
  }

  async function signOut() {
    if (auth && user.value) return run(() => firebaseSignOut(auth), 'Could not sign out.')
  }

  return { user, ready, busy, error, signIn, signOut }
}
