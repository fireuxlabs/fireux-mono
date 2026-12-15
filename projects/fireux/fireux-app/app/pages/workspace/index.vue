<!-- projects/fireux/fireux-app/app/pages/workspace/index.vue -->
<template>
  <UProgress v-if="!mounted || !ready || (uid && !membership && !error)" />
  <UEmpty v-else-if="!uid" title="Open your Project">
    <template #actions>
      <UButton to="/account" label="Sign in" />
      <UButton label="Try a guest Project" variant="outline" :loading="busy" @click="startGuest" />
    </template>
  </UEmpty>
  <UAlert v-else-if="error || provisioningError" color="error" title="Could not load your Workspaces." />
  <UProgress v-else-if="!membership?.myWorkspaces.length" />
  <UEmpty v-else-if="!projectId" title="No Project selected" />
  <ProjectDetail v-else :project-detail="projectDetail" />
  <UAlert v-if="failed && !uid" color="error" title="Could not start a guest session." />
</template>

<script setup lang="ts">
const { auth: { ready, uid, signInAnonymously }, appUserDetail, projectId, projectDetail, provisioningError } = useProjectWorkspace()
const { data: membership, error } = appUserDetail
const mounted = ref(false)
onMounted(() => { mounted.value = true })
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
