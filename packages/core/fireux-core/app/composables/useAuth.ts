import { useCurrentUser, useFirebaseAuth } from 'vuefire'

export function useAuth() {
  const auth = useRuntimeConfig().public.firebaseClient
    ? useFirebaseAuth()
    : null

  const user = auth ? useCurrentUser() : ref(undefined)

  return { user }
}
