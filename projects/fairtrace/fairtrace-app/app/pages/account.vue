<template>
  <UContainer>
    <UPage>
      <UPageHeader title="Account" />
      <UPageBody>
        <AuthDetail
          sign-in-label="Sign in with a test account"
          guest-label="Link a test account"
          guest-description="Link a fictional account to return to this Agency while the local emulators are running."
          linked-message="Your guest Agency is linked to this local test account."
          :provider="googleProvider"
        />
        <UButton to="/workspace" label="Open Workspace" />
      </UPageBody>
    </UPage>
  </UContainer>
</template>

<script setup lang="ts">
import { GoogleAuthProvider } from 'firebase/auth'

useHead({ title: 'Account · FairTrace' })
const googleProvider = new GoogleAuthProvider()
</script>
