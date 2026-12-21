<!-- packages/core/fireux-core/app/components/Auth/Detail.client.vue -->
<template>
  <UPageCard
    v-if="auth"
    as="section"
    :description="user?.isAnonymous ? guestDescription : user === null ? 'Sign in to access your account.' : undefined"
  >
    <template #title><h2>{{ user?.isAnonymous ? 'Guest account' : user ? 'Your account' : user === null ? 'Sign in' : 'Account' }}</h2></template>

    <template v-if="user && !user.isAnonymous" #description>
      <UUser
        :name="user.displayName || user.email || 'Signed in'"
        :description="user.displayName ? user.email ?? undefined : undefined"
        :avatar="{ src: user.photoURL ?? undefined }"
        size="lg" class="account-identity"
      />
    </template>

    <template v-if="error || user === undefined || conflict || linked" #header>
      <UAlert
        v-if="conflict"
        color="warning"
        variant="subtle"
        role="alert"
        title="That sign-in belongs to another account"
        description="Your guest work is still here. Switching accounts won’t move it, and you may lose access to it permanently."
      />
      <UAlert v-if="linked" color="success" variant="subtle" role="status" :title="linkedMessage" />
      <UAlert v-if="error" role="alert" color="error" variant="subtle" :title="error" />
      <p v-if="user === undefined" role="status">Checking sign-in…</p>
    </template>

    <template v-if="user !== undefined" #footer>
      <template v-if="conflict">
        <UButton label="Stay as guest" :disabled="busy" @click="reset" />
        <UButton v-if="!confirmSwitch" label="Try another account" variant="outline" :loading="busy" @click="changeSession('link')" />
        <UButton v-if="!confirmSwitch" label="Switch accounts…" variant="ghost" :disabled="busy" @click="confirmSwitch = true" />
        <UButton v-else label="Leave guest work and switch accounts" color="warning" :loading="busy" @click="changeSession('switch')" />
      </template>
      <UButton v-else-if="user?.isAnonymous" :label="guestLabel" :loading="busy" @click="changeSession('link')" />
      <UButton v-else-if="user" label="Sign out" color="neutral" variant="outline" :loading="busy" @click="changeSession('sign-out')" />
      <UButton v-else :label="signInLabel" :loading="busy" @click="changeSession('sign-in')" />
    </template>
  </UPageCard>
  <URadioGroup v-model="colorMode.preference" legend="Appearance" orientation="horizontal" :items="modes" />
</template>

<script setup lang="ts">
import { linkWithPopup, reload, signInWithPopup, signOut, type AuthProvider } from 'firebase/auth'
import { triggerRef } from 'vue'
import { useFirebaseAuth } from 'vuefire'

const props = withDefaults(defineProps<{
  signInLabel: string
  provider: AuthProvider
  guestLabel?: string
  guestDescription?: string
  linkedMessage?: string
}>(), {
  guestLabel: 'Save my guest work',
  guestDescription: 'Connect an account to keep access to your work on other devices.',
  linkedMessage: 'Your guest work is now saved to your account.',
})

const auth = useRuntimeConfig().public.firebaseClient ? useFirebaseAuth() : null
const { user } = useAuth()
const colorMode = useColorMode()
const modes = [
  { label: 'Light', value: 'light' },
  { label: 'Dark', value: 'dark' },
  { label: 'System', value: 'system' },
]
const busy = ref(false)
const error = ref('')

const conflict = ref(false)
const confirmSwitch = ref(false)
const linked = ref(false)

function reset() {
  error.value = ''
  linked.value = false
  conflict.value = false
  confirmSwitch.value = false
}

watch(() => user.value?.uid, reset, { flush: 'sync' })

async function changeSession(action: 'sign-in' | 'link' | 'switch' | 'sign-out') {
  if (!auth || user.value === undefined || busy.value) return
  const account = auth.currentUser
  if (account !== toRaw(user.value)) return
  if (action === 'sign-in' && account) return
  if (action === 'switch' && (!account?.isAnonymous || !conflict.value || !confirmSwitch.value)) return

  busy.value = true
  reset()
  try {
    if (action === 'link') {
      if (!account?.isAnonymous) return
      try {
        await linkWithPopup(account, props.provider)
      } catch (cause) {
        const code = (cause as { code?: string }).code
        if (auth.currentUser !== account || (code !== 'auth/network-request-failed' && code !== 'auth/provider-already-linked')) {
          throw cause
        }
        // Firebase may have committed the link before the response was lost.
        await reload(account)
        if (!account.providerData.some(entry => entry.providerId === props.provider.providerId)) throw cause
      }

      if (auth.currentUser !== account || account.isAnonymous) throw new Error('Account changed')
      // Linking mutates the same Firebase User in place.
      triggerRef(user)
      await account.getIdToken(true)
      if (auth.currentUser !== account) return
      linked.value = true
    } else if (action === 'sign-out') {
      await signOut(auth)
    } else {
      await signInWithPopup(auth, props.provider)
    }
  } catch (cause) {
    if (account !== auth.currentUser) return
    const code = (cause as { code?: string }).code
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') return
    if (action === 'link' && ['auth/credential-already-in-use', 'auth/email-already-in-use', 'auth/account-exists-with-different-credential'].includes(code ?? '')) {
      conflict.value = true
    } else if (code === 'auth/popup-blocked') {
      error.value = 'Allow pop-ups for this site and try again.'
    } else if (action === 'link') {
      error.value = 'Could not confirm registration. Check your connection and reload before trying again.'
    } else {
      error.value = action === 'sign-out' ? 'Could not sign out.' : 'Could not sign in.'
    }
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
