<!-- projects/misebox/misebox-app/app/pages/account.vue -->
<template>
  <UContainer class="workspace-home">
    <UPageHeader title="Account" />
    <AuthDetail
      sign-in-label="Sign in with Google"
      guest-label="Save my Kitchen with Google"
      guest-description="Keep your Kitchen, Items, Menus and prices. Connect Google to publish and return from another device."
      linked-message="Your Kitchen is saved to your Google account."
      :provider="googleProvider"
    />
    <nav aria-label="Workspace">
      <UButton to="/workspace" label="Open Kitchen" color="neutral" variant="outline" />
      <UButton v-if="showLibrary" to="/docs/components" label="Components" color="neutral" variant="outline" />
    </nav>
  </UContainer>
</template>

<script setup lang="ts">
import { GoogleAuthProvider } from 'firebase/auth'

const showLibrary = import.meta.dev
const googleProvider = new GoogleAuthProvider()
</script>

<style scoped>
.workspace-home {
  display: grid;
  gap: calc(var(--spacing) * 5);
  padding-block-end: calc(var(--spacing) * 10);
}
</style>
