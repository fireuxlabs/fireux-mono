<!-- packages/core/fireux-core/app/components/Auth/Detail.client.vue -->
<template>
  <UPageCard
    v-if="auth"
    as="section"
    :description="ready && !user ? 'Sign in to access your profile.' : undefined"
  >
    <template #title><h2>{{ user && !user.isAnonymous ? 'Your account' : 'Sign in' }}</h2></template>

    <template v-if="user && !user.isAnonymous" #description>
      <UUser
        :name="user.displayName || user.email || 'Signed in'"
        :description="user.displayName ? user.email ?? undefined : undefined"
        :avatar="{ src: user.photoURL ?? undefined }"
        size="lg" class="account-identity"
      />
    </template>

    <template v-if="error || !ready" #body>
      <UAlert v-if="error" role="alert" color="error" variant="subtle" :title="error" />
      <p v-else role="status">Checking sign-in…</p>
    </template>

    <template v-if="ready" #footer>
      <UButton v-if="user && !user.isAnonymous" label="Sign out" color="neutral" variant="outline" :loading="busy" @click="changeSession('sign-out')" />
      <UButton v-else :label="signInLabel" :loading="busy" @click="changeSession('sign-in')" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import { signInWithPopup, signOut, type AuthProvider } from 'firebase/auth'
import { useFirebaseAuth } from 'vuefire'

const props = defineProps<{
  signInLabel: string
  provider: AuthProvider
}>()

const auth = useRuntimeConfig().public.firebaseClient ? useFirebaseAuth() : null
const { user, ready } = useAuth()
const busy = ref(false)
const error = ref('')

async function changeSession(action: 'sign-in' | 'sign-out') {
  if (!auth || !ready.value || busy.value) return

  busy.value = true
  error.value = ''
  try {
    if (action === 'sign-in') await signInWithPopup(auth, props.provider)
    else await signOut(auth)
  } catch {
    error.value = action === 'sign-in' ? 'Could not sign in.' : 'Could not sign out.'
  } finally {
    busy.value = false
  }
}
</script>

<style scoped>
.account-identity {
  margin-block-start: calc(var(--spacing) * 3);
}
</style>
