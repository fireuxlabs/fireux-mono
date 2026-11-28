import type { FirebaseOptions } from 'firebase/app'
import type { Auth, AuthProvider, User } from 'firebase/auth'
import type { InjectionKey, Ref, ShallowRef } from 'vue'

type FirebaseAuthSession = {
  ready: Ref<boolean>
  user: ShallowRef<User | null>
  busy: Ref<boolean>
  error: Ref<string>
  getIdToken: () => Promise<string>
  signIn: (provider: AuthProvider) => Promise<void>
  signOut: () => Promise<void>
}

const sessionKey: InjectionKey<FirebaseAuthSession> = Symbol(
  'Firebase Auth session'
)

export function useFirebaseAuth() {
  return inject(sessionKey, undefined)
}

export function provideFirebaseAuth(
  {
    emulatorUrl,
    ...firebase
  }: FirebaseOptions & { projectId: string; emulatorUrl: string },
  name: string
) {
  const user = shallowRef<User | null>(null)
  const ready = ref(false)
  const busy = ref(false)
  const error = ref('')
  let auth: Auth | undefined
  let sdk: typeof import('firebase/auth') | undefined
  let unsubscribe: (() => void) | undefined
  let stopped = false

  onMounted(async () => {
    try {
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

      const [apps, authSdk] = await Promise.all([
        import('firebase/app'),
        import('firebase/auth'),
      ])
      if (stopped) return

      const existing = apps.getApps().find((app) => app.name === name)
      sdk = authSdk
      auth = sdk.getAuth(existing ?? apps.initializeApp(firebase, name))
      if (emulator && !auth.emulatorConfig)
        sdk.connectAuthEmulator(auth, emulator.origin)
      unsubscribe = sdk.onAuthStateChanged(
        auth,
        (currentUser) => {
          user.value = currentUser
          ready.value = true
        },
        () => {
          error.value = 'Could not check sign-in.'
        }
      )
    } catch {
      if (!stopped) error.value = 'Could not initialize authentication.'
    }
  })

  onUnmounted(() => {
    stopped = true
    unsubscribe?.()
    user.value = null
  })

  async function getIdToken() {
    if (!user.value) throw new Error('Sign-in required')
    return user.value.getIdToken()
  }

  async function signIn(provider: AuthProvider) {
    if (!auth || !sdk || !ready.value || busy.value || user.value) return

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

  const session = { user, ready, busy, error, getIdToken, signIn, signOut }
  provide(sessionKey, session)
  return session
}
