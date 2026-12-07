<template>
  <UContainer class="workspace-home">
    <AppDetail />
    <EcosystemDetail />
    <AuthDetail sign-in-label="Sign in with Google" :provider="googleProvider" />
    <UserDetail :terms-url="termsUrl" :privacy-url="privacyUrl" />
    <AppUserDetail />
    <nav aria-label="Workspace">
      <UButton to="/kitchens" label="Kitchen workspace" color="neutral" variant="outline" />
    </nav>
    <footer>
      <AppAttribution />
    </footer>
  </UContainer>
</template>

<script setup lang="ts">
import { AppAttribution } from '#components'
import { GoogleAuthProvider } from 'firebase/auth'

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
