<!-- projects/fireux/fireux-app/app/pages/index.vue -->
<template>
  <UContainer class="workspace-home">
    <AppDetail />
    <EcosystemDetail />
    <AuthDetail sign-in-label="Sign in with Google" :provider="googleProvider" />
    <UserDetail :terms-url="termsUrl" :privacy-url="privacyUrl" />
    <AppUserDetail />
    <nav aria-label="FireUX">
      <UButton to="/projects" label="My projects" color="neutral" variant="outline" />
      <UButton v-if="showLibrary" to="/docs/components" label="Components" color="neutral" variant="outline" />
    </nav>
  </UContainer>
</template>

<script setup lang="ts">
import { GoogleAuthProvider } from 'firebase/auth'

definePageMeta({ layout: 'default' })

const showLibrary = import.meta.dev
const googleProvider = new GoogleAuthProvider()
const { termsUrl, privacyUrl } = useRuntimeConfig().public.profileConsent
</script>

<style scoped>
.workspace-home {
  display: grid;
  gap: calc(var(--spacing) * 5);
  padding-block-end: calc(var(--spacing) * 10);
}
</style>
