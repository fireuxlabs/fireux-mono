<!-- projects/misebox/misebox-app/app/pages/workspace/index.vue -->
<template>
  <UProgress v-if="!mounted || !ready" />
  <div v-else-if="!uid">
    <UPageHeader title="Open your Kitchen" description="Sign in to return to your Kitchen or start a new one." />
    <UPageBody>
      <AuthDetail sign-in-label="Sign in with Google" :provider="provider" />
      <UButton variant="outline" label="Try a guest Kitchen" :loading="signingIn" @click="startGuest" />
      <p>Guest access depends on this browser. Save your Kitchen with Google from Account before clearing browser data or publishing a Menu.</p>
      <UAlert v-if="signInFailed" color="error" title="Could not start your Workspace session." />
    </UPageBody>
  </div>
  <UAlert v-else-if="failed || (error && !missing)" color="error" title="Could not load your Kitchen.">
    <template #actions><UButton label="Retry" @click="retry" /></template>
  </UAlert>
  <UProgress v-else-if="!membership" />
  <UEmpty v-else-if="!membership.myWorkspaces.length" title="Create your first Kitchen">
    <template #actions>
      <UButton label="Create Kitchen" :loading="busy" @click="createWorkspace" />
    </template>
  </UEmpty>
  <UEmpty v-else-if="!kitchenId" title="No Kitchen selected" />
  <KitchenWorkspaceDetail v-else />
</template>

<script setup lang="ts">
import { GoogleAuthProvider } from 'firebase/auth'

definePageMeta({ layout: 'workspace', alias: '/' })
const provider = new GoogleAuthProvider()
const workspace = useKitchenWorkspace()
const { auth: { uid, ready, signInAnonymously }, appUserDetail: { data: membership, missing }, kitchenId, error } = workspace
const { busy, failed, createWorkspace, retry } = useWorkspaceEntrance(workspace)
const mounted = ref(false)
onMounted(() => { mounted.value = true })
const signingIn = ref(false)
const signInFailed = ref(false)
async function startGuest() {
  signingIn.value = true
  signInFailed.value = false
  try {
    await signInAnonymously()
  } catch {
    signInFailed.value = true
  } finally {
    signingIn.value = false
  }
}
</script>
