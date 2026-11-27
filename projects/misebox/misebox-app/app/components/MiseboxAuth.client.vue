<template>
  <UCard>
    <template #header><h2>Authentication</h2></template>

    <UBadge v-if="canProvision" color="warning">User provisioning emulator</UBadge>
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
  <AppUserDetail v-if="user" :membership="membership" :failed="membershipFailed">
    <template v-if="canProvision && profile && membership === null" #actions>
      <UAlert v-if="joinError" color="error" :title="joinError" />
      <UButton label="Join this App" :loading="joining" @click="joinCurrentApp" />
    </template>
  </AppUserDetail>
  <UCard v-if="canProvision && user && profile === null">
    <template #header><h2>Create your FireUX User profile</h2></template>

    <form @submit.prevent="createProfile">
      <UFormField label="Display name" required>
        <UInput v-model="displayName" required maxlength="80" :disabled="creating" />
      </UFormField>
      <UFormField label="Handle" required>
        <UInput v-model="handle" required pattern="[a-z0-9][a-z0-9-]{2,29}" :disabled="creating" />
      </UFormField>
      <UCheckbox v-model="acceptedTerms" :disabled="creating">
        <template #label>
          I accept the <ULink to="https://misebox.app/legal/terms" target="_blank">Terms of Service</ULink>
          ({{ USER_CREATION_CONSENT.terms }}).
        </template>
      </UCheckbox>
      <UCheckbox v-model="acknowledgedPrivacy" :disabled="creating">
        <template #label>
          I acknowledge the <ULink to="https://misebox.app/legal/privacy" target="_blank">Privacy Policy</ULink>
          ({{ USER_CREATION_CONSENT.privacy }}).
        </template>
      </UCheckbox>
      <UAlert v-if="creationError" color="error" :title="creationError" />
      <UButton type="submit" label="Create profile" :loading="creating"
        :disabled="!acceptedTerms || !acknowledgedPrivacy" />
    </form>
  </UCard>
</template>

<script setup lang="ts">
import { USER_CREATION_CONSENT } from 'fireux-core/user-consent'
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
const membership = shallowRef<Awaited<ReturnType<typeof readMembership>> | null>()
const membershipFailed = ref(false)
const joining = ref(false)
const joinError = ref('')
let joinRequest: AbortController | undefined
const canProvision = ref(false)
const displayName = ref('')
const handle = ref('')
const acceptedTerms = ref(false)
const acknowledgedPrivacy = ref(false)
const creating = ref(false)
const creationError = ref('')
let creationRequest: AbortController | undefined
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
    onResponse({ response }) {
      if (signal.aborted || !import.meta.dev || !emulatorUrl) return

      const binding = response.headers.get('X-FireUX-Data-Source')
      if (!binding) return

      const { source, databaseId } = JSON.parse(binding)
      canProvision.value = source === 'emulator' && databaseId === 'user-provisioning'
    },
  })
}

async function readMembership(token: string, signal: AbortSignal) {
  return $fetch('/api/app-users/me', {
    headers: { Authorization: `Bearer ${token}` },
    retry: 0,
    signal,
  })
}

watch(user, async (current, _, onCleanup) => {
  profile.value = undefined
  profileFailed.value = false
  membership.value = undefined
  membershipFailed.value = false
  joinRequest?.abort()
  joining.value = false
  joinError.value = ''
  canProvision.value = false
  creationRequest?.abort()
  creating.value = false
  creationError.value = ''
  displayName.value = current?.displayName ?? ''
  handle.value = ''
  acceptedTerms.value = false
  acknowledgedPrivacy.value = false
  if (!current) return

  const controller = new AbortController()
  onCleanup(() => controller.abort())

  let token: string
  try {
    token = await current.getIdToken()
  } catch {
    if (!controller.signal.aborted) {
      profileFailed.value = true
      membershipFailed.value = true
    }
    return
  }
  if (controller.signal.aborted) return

  const { signal } = controller
  await Promise.all([
    readProfile(token, signal).then((result) => {
      if (!signal.aborted) profile.value = result
    }).catch((cause: { statusCode?: number } | null) => {
      if (signal.aborted) return
      if (cause?.statusCode === 404) profile.value = null
      else profileFailed.value = true
    }),
    readMembership(token, signal).then((result) => {
      if (!signal.aborted) membership.value = result
    }).catch((cause: { statusCode?: number } | null) => {
      if (signal.aborted) return
      if (cause?.statusCode === 404) membership.value = null
      else membershipFailed.value = true
    }),
  ])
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

onUnmounted(() => {
  creationRequest?.abort()
  joinRequest?.abort()
  unsubscribe?.()
})

async function createProfile() {
  const current = user.value
  if (!canProvision.value || !current || profile.value !== null || creating.value ||
    !acceptedTerms.value || !acknowledgedPrivacy.value) return

  const controller = new AbortController()
  creationRequest = controller
  creating.value = true
  creationError.value = ''
  try {
    const token = await current.getIdToken()
    if (controller.signal.aborted) return

    const result = await $fetch('/api/users/me', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: {
        handle: handle.value,
        display_name: displayName.value,
        terms_version: USER_CREATION_CONSENT.terms,
        privacy_version: USER_CREATION_CONSENT.privacy,
      },
      retry: 0,
      signal: controller.signal,
    })
    if (!controller.signal.aborted) profile.value = result
  } catch (cause) {
    if (!controller.signal.aborted) {
      creationError.value = (cause as { statusMessage?: string } | null)?.statusMessage ??
        'Could not create your profile.'
    }
  } finally {
    if (creationRequest === controller) {
      creationRequest = undefined
      creating.value = false
    }
  }
}

async function joinCurrentApp() {
  const current = user.value
  if (!canProvision.value || !current || !profile.value || membership.value !== null || joining.value) return

  const controller = new AbortController()
  joinRequest = controller
  joining.value = true
  joinError.value = ''
  try {
    const token = await current.getIdToken()
    if (controller.signal.aborted) return

    const result = await $fetch('/api/app-users/me/join', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      retry: 0,
      signal: controller.signal,
    })
    if (!controller.signal.aborted) membership.value = result
  } catch (cause) {
    if (!controller.signal.aborted) {
      joinError.value = (cause as { statusMessage?: string } | null)?.statusMessage ??
        'Could not join this App.'
    }
  } finally {
    if (joinRequest === controller) {
      joinRequest = undefined
      joining.value = false
    }
  }
}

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
