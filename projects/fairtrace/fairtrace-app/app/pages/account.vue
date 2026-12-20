<template>
  <UContainer>
    <UPage>
      <UPageHeader title="Account" />
      <UPageBody>
        <AuthDetail sign-in-label="Sign in with Google" :provider="googleProvider" />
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
