<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/WorkspaceIndex.vue -->
<template>
  <UProgress v-if="!mounted || !ready" />
  <UEmpty v-else-if="!uid" title="Open your Kitchen">
    <template #actions>
      <UButton to="/account" label="Sign in" />
      <UButton label="Try a guest Kitchen" variant="outline" :loading="signingIn" @click="startGuest" />
    </template>
    <UAlert v-if="signInFailed" color="error" title="Could not start a guest session." />
  </UEmpty>
  <UAlert v-else-if="failed || (error && !missing)" color="error" title="Could not load your Kitchen.">
    <template #actions><UButton label="Retry" @click="retry" /></template>
  </UAlert>
  <UEmpty v-else-if="missing || myWorkspaces?.length === 0" title="Create your first Kitchen">
    <template #actions>
      <UButton label="Create Kitchen" :loading="!!request" @click="createKitchen" />
    </template>
  </UEmpty>
  <UProgress v-else-if="!myWorkspaces" />
  <UEmpty v-else-if="!kitchenId" title="No Kitchen selected" />
  <UPageHeader v-else-if="kitchen" :title="kitchen.name" :description="kitchen.description" />
  <UProgress v-else />
</template>

<script setup lang="ts">
const { auth, myWorkspaces, missing, error, refresh, kitchenId, kitchenDetail, provision } = useKitchenWorkspace()
const { uid, ready, signInAnonymously } = auth
const { data: kitchen } = kitchenDetail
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

async function createKitchen() {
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
  if (kitchenId.value) return kitchenDetail.refresh()
  return refresh()
}
</script>
