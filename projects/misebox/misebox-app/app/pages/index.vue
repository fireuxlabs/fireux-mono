<template>
  <UContainer class="misebox-home" :class="{ 'auth-emulator-page': hasAuthEmulator }">
    <AppDetail />
    <EcosystemDetail />
    <AuthDetail sign-in-label="Sign in with Google" :provider="googleProvider" />
    <UserDetail
      terms-url="https://misebox.app/legal/terms"
      privacy-url="https://misebox.app/legal/privacy"
    />
    <AppUserDetail />
  </UContainer>
</template>

<script setup lang="ts">
import { GoogleAuthProvider } from 'firebase/auth'

const { firebaseAuth } = useRuntimeConfig().public
const googleProvider = new GoogleAuthProvider()
const hasAuthEmulator = import.meta.dev && Boolean(firebaseAuth.emulatorUrl)

provideAuth(firebaseAuth, 'misebox-auth')
</script>

<style scoped>
.misebox-home {
  display: grid;
  gap: calc(var(--spacing) * 4);
}

.auth-emulator-page {
  padding-block-end: 3lh;
}
</style>
