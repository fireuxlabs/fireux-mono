<!-- projects/misebox/misebox-app/app/pages/account.vue -->
<template>
  <UContainer class="workspace-home">
    <UPageHeader title="Account" />
    <AuthDetail sign-in-label="Sign in with Google" :provider="googleProvider" />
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
