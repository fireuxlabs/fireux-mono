<template>
  <UContainer class="workspace-home">
    <EcosystemDetail />
    <AuthDetail sign-in-label="Sign in with Google" :provider="googleProvider" />
    <nav aria-label="Workspace">
      <UButton to="/kitchens" label="Kitchen workspace" color="neutral" variant="outline" />
    </nav>
  </UContainer>
</template>

<script setup lang="ts">
import { GoogleAuthProvider } from 'firebase/auth'

const googleProvider = new GoogleAuthProvider()
</script>

<style scoped>
.workspace-home {
  display: grid;
  gap: calc(var(--spacing) * 5);
  padding-block-end: calc(var(--spacing) * 10);
}
</style>
