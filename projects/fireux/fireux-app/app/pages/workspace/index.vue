<!-- projects/fireux/fireux-app/app/pages/workspace/index.vue -->
<template>
  <UProgress v-if="!mounted || !ready" />
  <UEmpty v-else-if="!uid" title="Open your Project">
    <template #actions>
      <UButton to="/account" label="Sign in" />
      <UButton label="Try a guest Project" variant="outline" :loading="signingIn" @click="startGuest" />
    </template>
    <UAlert v-if="signInFailed" color="error" title="Could not start a guest session." />
  </UEmpty>
  <UAlert v-else-if="failed || (error && !missing)" color="error" title="Could not load your Project.">
    <template #actions><UButton label="Retry" @click="retry" /></template>
  </UAlert>
  <UProgress v-else-if="!membership" />
  <UEmpty v-else-if="!membership.myWorkspaces.length" title="Create your first Project">
    <template #actions>
      <UButton label="Create Project" :loading="busy" @click="createWorkspace" />
    </template>
  </UEmpty>
  <UEmpty v-else-if="!projectId" title="No Project selected" />
  <ProjectDetail v-else :project-detail="workspace.projectDetail" />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })
const workspace = useProjectWorkspace()
const { auth: { uid, ready, signInAnonymously }, appUserDetail: { data: membership, missing }, projectId, error } = workspace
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
