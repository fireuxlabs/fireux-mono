<!-- packages/extensions/fireux-workspace/app/components/Workspace/Detail.vue -->
<template>
  <UProgress v-if="user === undefined || (user && membership === 'pending')" aria-label="Loading Workspace" />
  <UEmpty v-else-if="!user" title="Sign in to open your Workspace">
    <template #actions><UButton to="/account" label="Account" /></template>
  </UEmpty>
  <UAlert v-else-if="membershipError || !current" color="error" title="Could not load your Workspace.">
    <template #actions><UButton label="Retry" @click="reload()" /></template>
  </UAlert>
  <UEmpty v-else-if="current && !entityId" :title="`No ${label} selected`">
    <template v-if="current.canCreate && !current.myWorkspaces.length" #actions>
      <UButton :label="`Create ${label}`" :loading="!!busy" @click="create" />
    </template>
  </UEmpty>
  <UProgress v-else-if="status === 'pending'" :aria-label="`Loading ${label}`" />
  <UAlert v-else-if="entityId && !entity" color="error" :title="`Could not load your ${label}.`">
    <template #actions><UButton label="Retry" @click="refresh()" /></template>
  </UAlert>
  <UForm v-else-if="entity && draft" :state="draft" :disabled="!!busy" class="entity-form" @submit="save">
    <UFormField label="Name" name="name" required>
      <UInput v-model="draft.name" class="field" required :maxlength="workspaceNameLimit" />
    </UFormField>
    <UFormField label="Description" name="description">
      <UTextarea v-model="draft.description" class="field" :rows="4" :maxlength="workspaceDescriptionLimit" />
    </UFormField>
    <div class="actions">
      <UButton type="submit" label="Save" :loading="!!busy" :disabled="!draft.name.trim()" />
      <UButton label="Cancel" color="neutral" variant="outline" :disabled="!!busy" @click="reset" />
    </div>
  </UForm>
  <UPageHeader v-else-if="entity" :title="entity.name" :description="entity.description">
    <template #links>
      <UButton label="Edit" icon="i-lucide-pencil" @click="draft = { name: entity.name, description: entity.description }" />
    </template>
  </UPageHeader>
  <UAlert v-if="failure" class="feedback" color="error" :title="failure" />
</template>

<script setup lang="ts">
import { workspaceNameLimit, workspaceDescriptionLimit, type WorkspaceEntity } from '../../../shared/entity'

const { label, entity, status, refresh, create: createEntity, update } = defineProps<{
  label: string
  entity?: WorkspaceEntity
  status: string
  refresh: () => Promise<unknown>
  create: (signal: AbortSignal) => Promise<boolean>
  update: (changes: Partial<WorkspaceEntity>, signal: AbortSignal) => Promise<unknown>
}>()
const { user } = useAuth()
const { current, entityId, status: membership, error: membershipError, refresh: reload } = useWorkspace()
const toast = useToast()
const draft = ref<WorkspaceEntity>()
const failure = ref('')
const busy = shallowRef<AbortController>()

function reset() {
  busy.value?.abort()
  busy.value = undefined
  draft.value = undefined
  failure.value = ''
}
watch([() => user.value?.uid, entityId], reset, { flush: 'sync' })
onScopeDispose(reset)

async function create() {
  if (busy.value || !current.value?.canCreate || current.value.myWorkspaces.length) return
  const request = new AbortController()
  busy.value = request
  failure.value = ''
  try {
    if (await createEntity(request.signal) && !request.signal.aborted) await reload()
  } catch {
    if (!request.signal.aborted) failure.value = `Could not create your ${label}. Try again.`
  } finally {
    if (busy.value === request) busy.value = undefined
  }
}

async function save() {
  if (busy.value || !entity || !draft.value?.name.trim()) return
  const { name, description } = draft.value
  const changes = {
    ...(name !== entity.name && { name }),
    ...(description !== entity.description && { description }),
  }
  if (!Object.keys(changes).length) return reset()
  const request = new AbortController()
  busy.value = request
  failure.value = ''
  try {
    const saved = await update(changes, request.signal)
    if (!request.signal.aborted && saved) {
      draft.value = undefined
      toast.add({ title: `${label} saved`, color: 'success' })
    }
  } catch {
    if (request.signal.aborted) return
    if (!entity) return reset()
    failure.value = `Could not save your ${label}. Try again.`
  } finally {
    if (busy.value === request) busy.value = undefined
  }
}
</script>

<style scoped>
.entity-form {
  display: grid;
  gap: calc(4 * var(--spacing));
  max-inline-size: var(--container-xl);
}
.field { inline-size: 100%; }
.actions { display: flex; gap: calc(2 * var(--spacing)); }
.feedback { margin-block-start: calc(4 * var(--spacing)); }
</style>
