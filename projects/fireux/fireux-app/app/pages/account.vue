<!-- projects/fireux/fireux-app/app/pages/account.vue -->
<template>
  <UContainer>
    <UPage>
      <UPageHeader title="Account" />
      <UPageBody>
        <AuthDetail
          sign-in-label="Sign in with Google"
          guest-label="Save my Project with Google"
          guest-description="Connect Google to keep your Project and open it from another device."
          linked-message="Your Project is saved to your Google account."
          :provider="googleProvider"
        />
      </UPageBody>
    </UPage>
  </UContainer>
</template>

<script setup lang="ts">
import { GoogleAuthProvider } from 'firebase/auth'

const googleProvider = new GoogleAuthProvider()
</script>
