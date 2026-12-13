<!-- projects/misebox/misebox-app/app/pages/workspace/index.vue -->
<template>
  <UProgress v-if="!ready" />
  <KitchenWorkspaceDetail v-else-if="user" />
  <UContainer v-else>
    <UPageHeader title="Open your Kitchen" description="Sign in to return to your Kitchen or start a new one." />
    <UPageBody>
      <AuthDetail sign-in-label="Sign in with Google" :provider="provider" />
      <UButton variant="outline" label="Try a guest Kitchen" :loading="busy" @click="startGuest" />
      <p>Guest work stays in this browser session. Sign in first to publish Menus.</p>
      <UAlert v-if="failed" color="error" title="Could not start your Workspace session." />
    </UPageBody>
  </UContainer>
</template>

<script setup lang="ts">
import { GoogleAuthProvider } from 'firebase/auth'

definePageMeta({ alias: '/' })
const provider = new GoogleAuthProvider()
const { user, ready, signInAnonymously } = useWorkspace().auth
const busy = ref(false)
const failed = ref(false)
async function startGuest() {
  busy.value = true
  failed.value = false
  try {
    await signInAnonymously()
  } catch {
    failed.value = true
  } finally {
    busy.value = false
  }
}
</script>
