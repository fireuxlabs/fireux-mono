<!-- projects/misebox/misebox-app/app/pages/account.vue -->
<template>
  <UContainer class="workspace-home">
    <UPageHeader title="Account" />
    <AppDetail />
    <EcosystemDetail />
    <AuthDetail sign-in-label="Sign in with Google" :provider="googleProvider" />
    <UserDetail :terms-url="termsUrl" :privacy-url="privacyUrl" />
    <AppUserDetail />
    <details v-if="identityJson">
      <summary>Identity JSON</summary>
      <pre><code>{{ JSON.stringify(identityJson, null, 2) }}</code></pre>
    </details>
    <nav aria-label="Workspace">
      <UButton to="/kitchens" label="Your Kitchens" color="neutral" variant="outline" />
      <UButton v-if="showLibrary" to="/docs/components" label="Components" color="neutral" variant="outline" />
    </nav>
  </UContainer>
</template>

<script setup lang="ts">
import { GoogleAuthProvider } from 'firebase/auth'

const showLibrary = import.meta.dev
const googleProvider = new GoogleAuthProvider()
const { termsUrl, privacyUrl } = useRuntimeConfig().public.profileConsent
const identityJson = import.meta.dev ? (() => {
  const { ready, uid } = useAuth()
  const { detail: user } = useUser()
  const { detail: appUser } = useAppUser()

  return computed(() => ({
    auth: { ready: ready.value, uid: uid.value ?? null },
    user: {
      data: user.data.value ?? null,
      status: user.status.value,
      error: user.error.value ? { statusCode: user.error.value.statusCode ?? null } : null,
    },
    appUser: {
      data: appUser.data.value ?? null,
      status: appUser.status.value,
      error: appUser.error.value ? { statusCode: appUser.error.value.statusCode ?? null } : null,
    },
  }))
})() : undefined
</script>

<style scoped>
.workspace-home {
  display: grid;
  gap: calc(var(--spacing) * 5);
  padding-block-end: calc(var(--spacing) * 10);
}
</style>
