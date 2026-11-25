<template>
  <UCard>
    <template #header><h2>Authentication</h2></template>

    <UAlert v-if="error" color="error" :title="error" />
    <p v-if="!ready && !error">Checking sign-in…</p>
    <template v-if="ready">
      <template v-if="user">
        <UAvatar v-if="user.photoURL" :src="user.photoURL" :alt="user.displayName || 'Google profile picture'" />
        <dl>
          <dt>Firebase UID</dt>
          <dd>{{ user.uid }}</dd>
          <dt>Display name</dt>
          <dd>{{ user.displayName || 'Unavailable' }}</dd>
          <dt>Email</dt>
          <dd>{{ user.email || 'Unavailable' }}</dd>
        </dl>
      </template>
      <UButton
        :label="user ? 'Sign out' : 'Sign in with Google'"
        :loading="busy"
        @click="changeSignIn"
      />
    </template>
  </UCard>
  <UserDetail v-if="user" :user="profile" :failed="profileFailed" />
</template>

<script setup lang="ts">
import { getApps, initializeApp } from 'firebase/app'
import {
  connectAuthEmulator,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type Auth,
  type User,
} from 'firebase/auth'

const { emulatorUrl, ...firebase } = useRuntimeConfig().public.firebaseAuth
const user = shallowRef<User | null>(null)
const profile = shallowRef<Awaited<ReturnType<typeof readProfile>> | null>()
const profileFailed = ref(false)
const ready = ref(false)
const busy = ref(false)
const error = ref('')
let auth: Auth | undefined
let unsubscribe: (() => void) | undefined

async function readProfile(token: string, signal: AbortSignal) {
  return $fetch('/api/users/me', {
    headers: { Authorization: `Bearer ${token}` },
    retry: 0,
    signal,
  })
}

watch(user, async (current, _, onCleanup) => {
  profile.value = undefined
  profileFailed.value = false
  if (!current) return

  const controller = new AbortController()
  onCleanup(() => controller.abort())

  try {
    const token = await current.getIdToken()
    if (controller.signal.aborted) return

    const result = await readProfile(token, controller.signal)
    if (!controller.signal.aborted) profile.value = result
  } catch (cause) {
    if (controller.signal.aborted) return

    if ((cause as { statusCode?: number } | null)?.statusCode === 404) profile.value = null
    else profileFailed.value = true
  }
}, { flush: 'sync' })

onMounted(() => {
  try {
    const name = 'misebox-auth'
    const existing = getApps().find(app => app.name === name)
    const emulator = emulatorUrl ? URL.parse(emulatorUrl) : null
    if (emulatorUrl && (!import.meta.dev || !firebase.projectId.startsWith('demo-') ||
      emulator?.protocol !== 'http:' || emulator.hostname !== '127.0.0.1' ||
      !emulator.port || emulator.origin !== emulatorUrl)) {
      throw new Error('Invalid Auth emulator configuration')
    }
    if (firebase.projectId.startsWith('demo-') && !emulator) {
      throw new Error('Auth emulator is required for the demo project')
    }

    auth = getAuth(existing ?? initializeApp(firebase, name))
    if (emulator && !auth.emulatorConfig) connectAuthEmulator(auth, emulator.origin)
    unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      user.value = currentUser
      ready.value = true
    }, () => {
      error.value = 'Could not check sign-in.'
    })
  } catch {
    error.value = 'Could not initialize authentication.'
  }
})

onUnmounted(() => unsubscribe?.())

async function changeSignIn() {
  if (!auth || busy.value) return

  const signingOut = user.value !== null
  busy.value = true
  error.value = ''
  try {
    if (signingOut) await signOut(auth)
    else await signInWithPopup(auth, new GoogleAuthProvider())
  } catch {
    error.value = signingOut ? 'Could not sign out.' : 'Could not sign in with Google.'
  } finally {
    busy.value = false
  }
}
</script>
