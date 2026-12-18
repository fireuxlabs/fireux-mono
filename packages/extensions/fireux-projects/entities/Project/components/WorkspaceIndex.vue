<!-- packages/extensions/fireux-projects/entities/Project/components/WorkspaceIndex.vue -->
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
  <UEmpty v-else-if="missing || myWorkspaces?.length === 0" title="Create your first Project">
    <template #actions>
      <UButton label="Create Project" :loading="!!request" @click="createProject" />
    </template>
  </UEmpty>
  <UProgress v-else-if="!myWorkspaces" />
  <UEmpty v-else-if="!projectId" title="No Project selected" />
  <ProjectDetail v-else :project-detail="projectDetail" />
</template>

<script setup lang="ts">
const { auth, myWorkspaces, missing, error, refresh, projectId, projectDetail, provision } = useProjectWorkspace()
const { uid, ready, signInAnonymously } = auth
const appUser = useAppUser()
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

const request = shallowRef<AbortController>()
const failed = ref(false)
function cancel() {
  request.value?.abort()
  request.value = undefined
  failed.value = false
}
watch(uid, cancel, { flush: 'sync' })
onScopeDispose(cancel)

async function createProject() {
  if (request.value || !uid.value || (!missing.value && myWorkspaces.value?.length !== 0)) return
  const controller = new AbortController()
  request.value = controller
  try {
    if (missing.value) await appUser.create(controller.signal)
    controller.signal.throwIfAborted()
    await provision(controller.signal)
    if (!controller.signal.aborted) await refresh()
  } catch {
    if (!controller.signal.aborted) failed.value = true
  } finally {
    if (request.value === controller) request.value = undefined
  }
}

function retry() {
  failed.value = false
  if (projectId.value) return projectDetail.refresh()
  return refresh()
}
</script>
