import type { FirebaseOptions } from 'firebase/app'
import type { Auth, User } from 'firebase/auth'
import type { InjectionKey, Ref, ShallowRef } from 'vue'

type FirebaseAuthSession = {
  ready: Ref<boolean>
  user: ShallowRef<User | null>
  busy: Ref<boolean>
  error: Ref<string>
  getIdToken: () => Promise<string>
  changeSignIn: () => Promise<void>
}

const sessionKey: InjectionKey<FirebaseAuthSession> = Symbol(
  'Firebase Auth session'
)

export function useFirebaseAuthSession() {
  return inject(sessionKey, undefined)
}

export function provideFirebaseAuthSession(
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

  async function changeSignIn() {
    if (!auth || !sdk || busy.value) return

    const signingOut = user.value !== null
    busy.value = true
    error.value = ''
    try {
      if (signingOut) await sdk.signOut(auth)
      else await sdk.signInWithPopup(auth, new sdk.GoogleAuthProvider())
    } catch {
      if (!stopped)
        error.value = signingOut
          ? 'Could not sign out.'
          : 'Could not sign in with Google.'
    } finally {
      busy.value = false
    }
  }

  const session = { user, ready, busy, error, getIdToken, changeSignIn }
  provide(sessionKey, session)
  return session
}
