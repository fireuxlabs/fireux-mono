<!-- projects/fireux/fireux-app/app/pages/account.vue -->
<template>
  <UContainer>
    <UPage>
      <UPageHeader title="Account" />
      <UPageBody>
        <AuthDetail sign-in-label="Sign in with Google" :provider="googleProvider" />
        <UserDetail :terms-url="termsUrl" :privacy-url="privacyUrl" />
        <AppUserDetail />
      </UPageBody>
    </UPage>
  </UContainer>
</template>

<script setup lang="ts">
import { GoogleAuthProvider } from 'firebase/auth'

const googleProvider = new GoogleAuthProvider()
const { termsUrl, privacyUrl } = useRuntimeConfig().public.profileConsent
</script>
