<!-- packages/core/fireux-core/app/components/Auth/Actions.client.vue -->
<template>
  <div class="space-y-3">
    <UAlert v-if="error" role="alert" color="error" variant="subtle" :title="error" />
    <UAlert v-else-if="step === 'linked'" role="status" color="success" variant="subtle" title="Your guest account is now linked to Google." />

    <UAlert
      v-if="showConflict"
      color="warning"
      variant="subtle"
      role="alert"
      class="text-start"
      title="That sign-in belongs to another account"
      description="Your guest work is still here. Switching accounts won’t move it, and you may lose access to it permanently."
    >
      <template #actions>
        <UButton label="Stay as guest" :disabled="busy" @click="reset" />
        <UButton v-if="step === 'confirm'" label="Leave guest work and switch accounts" color="warning" :ui="{ label: 'whitespace-normal' }" :loading="busy" @click="changeSession('switch')" />
        <template v-else>
          <UButton label="Try another account" variant="outline" :loading="busy" @click="changeSession('link')" />
          <UButton label="Switch accounts…" variant="ghost" :disabled="busy" @click="step = 'confirm'" />
        </template>
      </template>
    </UAlert>
    <UButton
      v-else-if="user && !user.isAnonymous"
      label="Sign out"
      color="neutral"
      variant="ghost"
      :loading="busy"
      @click="changeSession('sign-out')"
    />
    <UButton
      v-else
      block
      size="xl"
      color="neutral"
      icon="i-logos-google-icon"
      label="Continue with Google"
      class="min-h-12 rounded-lg"
      :loading="busy"
      @click="changeSession(user?.isAnonymous ? 'link' : 'sign-in')"
    />
  </div>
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
