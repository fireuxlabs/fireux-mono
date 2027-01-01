<!-- packages/extensions/fireux-workspace/app/components/Workspace/Entry.vue -->
<template>
  <section class="workspace-surface">
    <UProgress v-if="user === undefined || (user && membership === 'pending')" aria-label="Loading Workspace" />
    <UEmpty v-else-if="!user" icon="i-lucide-user-round" title="Sign in to open your Workspace">
      <template #actions>
        <UButton to="/account" color="neutral" size="xl" label="Account" trailing-icon="i-lucide-arrow-right" />
      </template>
    </UEmpty>
    <UAlert v-else-if="membershipError || !current" color="error" title="Could not load your Workspace.">
      <template #actions><UButton label="Retry" color="neutral" size="xl" @click="reload()" /></template>
    </UAlert>
    <template v-else-if="!entityId && current.canCreate && create">
      <WorkspaceCreate v-if="!initialName" :key="user.uid" :label="label.toLowerCase()" :loading="!!creating" @submit="createFirst" />
      <UProgress v-else-if="creating" :aria-label="`Preparing your ${label}`" />
      <UEmpty v-else-if="!failed" :title="`No ${label} selected`" />
      <UAlert v-if="failed" color="error" :title="`Could not create your ${label}.`">
        <template v-if="initialName" #actions>
          <UButton label="Retry" color="neutral" @click="createFirst({ name: initialName, description: '' })" />
        </template>
      </UAlert>
    </template>
    <UEmpty v-else-if="!entityId" icon="i-lucide-folder-open" :title="`No ${label} selected`" />
    <UProgress v-else-if="status === 'pending'" :aria-label="`Loading ${label}`" />
    <UAlert v-else-if="!entity || entity.id !== entityId" color="error" :title="`Could not load your ${label}.`">
      <template #actions><UButton label="Retry" color="neutral" size="xl" @click="refresh()" /></template>
    </UAlert>
    <slot v-else :key="JSON.stringify([user.uid, workspace, entityId])" :record="entity" />
  </section>
</template>

<script setup lang="ts">
import type { WorkspaceEntity } from '../../../shared/entity'

const { label, initialName, entity, status, refresh, create } = defineProps<{
  label: string
  initialName?: string
  entity?: WorkspaceEntity & { id: string }
  status: string
  refresh: () => Promise<unknown>
  create?: (input: WorkspaceEntity, signal: AbortSignal) => Promise<{ id: string } | void>
}>()
const { user } = useAuth()
const { current, entityId, workspace, status: membership, error: membershipError, refresh: reload, select } = useWorkspace()
const creating = shallowRef<AbortController>()
const failed = ref(false)
let entered = false

function reset() {
  entered = false
  creating.value?.abort()
  creating.value = undefined
  failed.value = false
}
watch([() => user.value?.uid, workspace], reset, { flush: 'sync' })
onScopeDispose(reset)

// Only a page that supplies a starter name can initiate its first creation.
if (initialName) {
  watch(current, access => {
    if (!access || entered) return
    entered = true
    if (access.canCreate && !entityId.value) void createFirst({ name: initialName, description: '' })
  }, { immediate: true })
}

async function createFirst(input: WorkspaceEntity) {
  if (!create || !current.value?.canCreate || entityId.value || creating.value) return
  const request = new AbortController()
  creating.value = request
  failed.value = false
  try {
    const saved = await create(input, request.signal)
    if (request.signal.aborted) return
    // A concurrent first creation returns 204. Reacquire its reference too.
    await reload()
    if (request.signal.aborted || !current.value) return
    const id = saved?.id ?? entityId.value
    if (!id || !select(id)) failed.value = true
  } catch {
    if (!request.signal.aborted) failed.value = true
  } finally {
    if (creating.value === request) creating.value = undefined
  }
}
</script>
