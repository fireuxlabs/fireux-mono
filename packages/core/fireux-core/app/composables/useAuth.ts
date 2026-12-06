// packages/core/fireux-core/app/composables/useAuth.ts
import type { FirebaseOptions } from 'firebase/app'
import type { Auth, AuthProvider, User } from 'firebase/auth'
import type { InjectionKey, Ref, ShallowRef } from 'vue'
import type { FirebaseClientConfig } from '../utils/firebase-client'

type FirebaseAuthSession = {
  ready: Ref<boolean>
  user: ShallowRef<User | null>
  busy: Ref<boolean>
  error: Ref<string>
  signIn: (provider: AuthProvider) => Promise<void>
  signOut: () => Promise<void>
}

const sessionKey: InjectionKey<FirebaseAuthSession> = Symbol(
  'Firebase Auth session'
)

export function useAuth() {
  return inject(sessionKey, undefined)
}

type FirebaseAuthOptions = FirebaseOptions & { projectId: string; emulatorUrl: string }

export function provideAuth(): FirebaseAuthSession
export function provideAuth(config: FirebaseAuthOptions, name: string): FirebaseAuthSession
export function provideAuth(config?: FirebaseAuthOptions, name?: string) {
  const clientConfig = config
    ? undefined
    : (useRuntimeConfig().public as { firebaseClient?: FirebaseClientConfig }).firebaseClient
  const options = config ?? clientConfig
  const user = shallowRef<User | null>(null)
  const ready = ref(false)
  const busy = ref(false)
  const error = ref('')
  let auth: Auth | undefined
  let sdk: typeof import('firebase/auth') | undefined
  let unsubscribe: (() => void) | undefined
  let stopped = false

  onMounted(async () => {
    if (!options) {
      error.value = 'Firebase browser configuration is required.'
      return
    }
    try {
      const { emulatorUrl, ...firebase } = options
      const emulator = emulatorUrl ? URL.parse(emulatorUrl) : null
      if (
        emulatorUrl &&
        (!import.meta.dev ||
          !firebase.projectId.startsWith('demo-') ||
          emulator?.protocol !== 'http:' ||
          emulator.hostname !== '127.0.0.1' ||
          !emulator.port ||
          emulator.origin !== emulatorUrl)
      ) {
        throw new Error('Invalid Auth emulator configuration')
      }
      if (firebase.projectId.startsWith('demo-') && !emulator) {
        throw new Error('Auth emulator is required for the demo project')
      }

      const [{ initializeApp }, { getFirebaseClientApp }, authSdk] = await Promise.all([
        import('firebase/app'),
        import('../utils/firebase-client'),
        import('firebase/auth'),
      ])
      if (stopped) return

      const app = clientConfig
        ? getFirebaseClientApp(clientConfig)
        : initializeApp(firebase, name)
      sdk = authSdk
      auth = sdk.getAuth(app)
      if (emulator && !auth.emulatorConfig)
        sdk.connectAuthEmulator(auth, emulator.origin)
      unsubscribe = sdk.onAuthStateChanged(auth, (currentUser) => {
        user.value = currentUser
        ready.value = true
      })
    } catch {
      if (!stopped) error.value = 'Could not initialize authentication.'
    }
  })

  onUnmounted(() => {
    stopped = true
    unsubscribe?.()
    user.value = null
  })

  async function signIn(provider: AuthProvider) {
    if (stopped || !auth || !sdk || !ready.value || busy.value || user.value) return

    busy.value = true
    error.value = ''
    try {
      await sdk.signInWithPopup(auth, provider)
    } catch {
      if (!stopped) error.value = 'Could not sign in.'
    } finally {
      busy.value = false
    }
  }

  async function signOut() {
    if (!auth || !sdk || !ready.value || busy.value || !user.value) return

    busy.value = true
    error.value = ''
    try {
      await sdk.signOut(auth)
    } catch {
      if (!stopped) error.value = 'Could not sign out.'
    } finally {
      busy.value = false
    }
  }

  const session = { user, ready, busy, error, signIn, signOut }
  provide(sessionKey, session)
  return session
}
