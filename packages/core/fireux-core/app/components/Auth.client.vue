<!-- packages/core/fireux-core/app/components/Auth.client.vue -->
<template>
  <UPageCard v-if="auth" :as="{ root: 'section', title: 'h2' }" v-bind="heading">
    <template v-if="user && !user.isAnonymous" #description>
      <UUser
        :name="user.displayName || user.email || 'Signed in'"
        :description="user.displayName ? user.email ?? undefined : undefined"
        :avatar="{ src: user.photoURL ?? undefined }"
        size="lg" class="mbs-3"
      />
    </template>

    <template v-if="error || user === undefined || step !== 'idle'" #header>
      <UAlert
        v-if="showConflict"
        color="warning"
        variant="subtle"
        role="alert"
        title="That sign-in belongs to another account"
        description="Your guest work is still here. Switching accounts won’t move it, and you may lose access to it permanently."
      />
      <UAlert v-if="error" role="alert" color="error" variant="subtle" :title="error" />
      <UAlert v-else-if="step === 'linked'" color="success" variant="subtle" role="status" title="Your guest account is now linked to Google." />
      <p v-if="user === undefined" role="status">Checking sign-in…</p>
    </template>

    <template v-if="user !== undefined" #footer>
      <template v-if="showConflict">
        <UButton label="Stay as guest" :disabled="busy" @click="reset" />
        <UButton v-if="step === 'conflict'" label="Try another account" variant="outline" :loading="busy" @click="changeSession('link')" />
        <UButton v-if="step === 'conflict'" label="Switch accounts…" variant="ghost" :disabled="busy" @click="step = 'confirm'" />
        <UButton v-else label="Leave guest work and switch accounts" color="warning" :loading="busy" @click="changeSession('switch')" />
      </template>
      <UButton v-else-if="user?.isAnonymous" label="Sign in" :loading="busy" @click="changeSession('link')" />
      <UButton v-else-if="user" label="Sign out" color="neutral" variant="outline" :loading="busy" @click="changeSession('sign-out')" />
      <UButton v-else label="Sign in with Google" :loading="busy" @click="changeSession('sign-in')" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import { GoogleAuthProvider, linkWithPopup, reload, signInWithPopup, signOut } from 'firebase/auth'
import { triggerRef } from 'vue'

const provider = new GoogleAuthProvider()
const { auth, user } = useAuth()
const busy = ref(false)
const error = ref('')
const step = ref<'idle' | 'conflict' | 'confirm' | 'linked'>('idle')
const showConflict = computed(() => user.value?.isAnonymous && (step.value === 'conflict' || step.value === 'confirm'))
const heading = computed(() => {
  const account = user.value
  if (account === undefined) return { title: 'Account' }
  if (!account) return { title: 'Sign in', description: 'Sign in to access your account.' }
  if (account.isAnonymous) return { title: 'Guest account', description: 'Sign in with Google to keep access to your guest work on other devices.' }
  return { title: 'Your account' }
})

// A popup can finish after switching away and back to the same user.
let revision = 0
function reset() {
  revision++
  error.value = ''
  step.value = 'idle'
}

watch(() => toRaw(user.value), reset, { flush: 'sync' })

async function changeSession(action: 'sign-in' | 'link' | 'switch' | 'sign-out') {
  if (!auth || user.value === undefined || busy.value) return
  const account = auth.currentUser
  const started = revision
  const current = () => started === revision && account === auth.currentUser && account === toRaw(user.value)
  if (!current()) return
  if (action === 'sign-in' && account) return
  if (action === 'sign-out' && (!account || account.isAnonymous)) return
  if (action === 'switch' && (!account?.isAnonymous || step.value !== 'confirm')) return

  busy.value = true
  error.value = ''
  try {
    if (action === 'link') {
      if (!account?.isAnonymous) return
      try {
        await linkWithPopup(account, provider)
      } catch (cause) {
        const code = (cause as { code?: string }).code
        if (!current() || (code !== 'auth/network-request-failed' && code !== 'auth/provider-already-linked')) {
          throw cause
        }
        // Firebase may have committed the link before the response was lost.
        await reload(account)
        if (!account.providerData.some(entry => entry.providerId === provider.providerId)) throw cause
      }

      if (!current()) return
      if (account.isAnonymous) throw new Error('Link unconfirmed')
      // Linking mutates the same Firebase User in place.
      triggerRef(user)
      step.value = 'linked'
      await account.getIdToken(true)
    } else if (action === 'sign-out') {
      step.value = 'idle'
      await signOut(auth)
    } else {
      await signInWithPopup(auth, provider)
    }
  } catch (cause) {
    if (!current()) return
    if (step.value === 'linked') {
      error.value = 'Your guest account is linked to Google, but the session could not refresh. Reload this page.'
      return
    }
    const code = (cause as { code?: string }).code
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') return
    if (action === 'link' && ['auth/credential-already-in-use', 'auth/email-already-in-use', 'auth/account-exists-with-different-credential'].includes(code ?? '')) {
      step.value = 'conflict'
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
