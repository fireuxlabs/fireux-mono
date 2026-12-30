<!-- packages/extensions/fireux-workspace/app/components/Workspace/Detail.vue -->
<template>
  <UProgress v-if="user === undefined || (user && membership === 'pending')" aria-label="Loading Workspace" />
  <UEmpty v-else-if="!user" title="Sign in to open your Workspace">
    <template #actions><UButton to="/account" label="Account" /></template>
  </UEmpty>
  <UAlert v-else-if="membershipError || !current" color="error" title="Could not load your Workspace.">
    <template #actions><UButton label="Retry" @click="reload()" /></template>
  </UAlert>
  <template v-else-if="!entityId && current.canCreate && writable && create">
    <slot :key="user.uid" name="create" :submit="createFirst" :loading="!!creating" />
    <UAlert v-if="failed" color="error" :title="`Could not create your ${label}.`" />
  </template>
  <UEmpty v-else-if="!entityId" :title="`No ${label} selected`" />
  <UProgress v-else-if="status === 'pending'" :aria-label="`Loading ${label}`" />
  <UAlert v-else-if="entityId && !entity" color="error" :title="`Could not load your ${label}.`">
    <template #actions><UButton label="Retry" @click="refresh()" /></template>
  </UAlert>
  <template v-else-if="entity && entityId">
    <UPageHeader class="record-summary" :description="entity.description">
      <template #title><slot name="title">{{ entity.name }}</slot></template>
    </UPageHeader>
    <WorkspaceEdit
      v-if="writable && update"
      :key="`${user.uid}:${entityId}`"
      :id="entityId"
      :entity="entity"
      :update="update"
    />
  </template>
</template>

<script setup lang="ts">
import type { WorkspaceEntity } from '../../../shared/entity'

const { label, entity, status, refresh, create, update } = defineProps<{
  label: string
  entity?: WorkspaceEntity
  status: string
  refresh: () => Promise<unknown>
  create?: (input: WorkspaceEntity, signal: AbortSignal) => Promise<{ id: string } | void>
  update?: (id: string, changes: Partial<WorkspaceEntity>, signal: AbortSignal) => Promise<unknown>
}>()
const { auth, user } = useAuth()
const writable = !!auth?.emulatorConfig
const { current, entityId, status: membership, error: membershipError, refresh: reload, select, workspaceTo } = useWorkspace()
const creating = shallowRef<AbortController>()
const failed = ref(false)

function reset() {
  creating.value?.abort()
  creating.value = undefined
  failed.value = false
}
watch(() => user.value?.uid, reset, { flush: 'sync' })
onScopeDispose(reset)

async function createFirst(input: WorkspaceEntity) {
  if (!writable || !create || !current.value?.canCreate || entityId.value || creating.value) return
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
    if (id && select(id)) await navigateTo(workspaceTo('/workspace'), { replace: true })
  } catch {
    if (!request.signal.aborted) failed.value = true
  } finally {
    if (creating.value === request) creating.value = undefined
  }
}
</script>
