<!-- packages/extensions/fireux-workspace/app/components/Workspace/Edit.vue -->
<template>
  <UButton v-if="!draft" label="Edit" @click="draft = { name: entity.name, description: entity.description }" />
  <UForm v-else :state="draft" :disabled="saving" @submit="save">
    <UFormField label="Name" name="name" required>
      <UInput v-model="draft.name" :maxlength="entityNameLimit" />
    </UFormField>
    <UFormField label="Description" name="description">
      <UTextarea v-model="draft.description" :maxlength="entityDescriptionLimit" />
    </UFormField>
    <UAlert v-if="error" color="error" :title="error" />
    <UButton type="submit" label="Save" :loading="saving" />
    <UButton label="Cancel" variant="ghost" @click="cancel" />
  </UForm>
</template>

<script setup lang="ts">
import type { WorkspaceEntity } from '../../../shared/entity'

const { id, entity, update } = defineProps<{
  id: string
  entity: WorkspaceEntity
  update: (id: string, changes: Partial<WorkspaceEntity>, signal: AbortSignal) => Promise<unknown>
}>()
const draft = ref<WorkspaceEntity>()
const saving = ref(false)
const error = ref('')
const request = new AbortController()
onScopeDispose(() => request.abort())

function cancel() {
  draft.value = undefined
  error.value = ''
}

async function save() {
  if (!draft.value || saving.value) return
  const result = readEntityFields(draft.value)
  if ('error' in result) {
    error.value = result.error
    return
  }
  const { changes } = result
  if (changes.name === entity.name) delete changes.name
  if (changes.description === entity.description) delete changes.description
  if (!Object.keys(changes).length) return cancel()

  saving.value = true
  try {
    await update(id, changes, request.signal)
    cancel()
  } catch {
    error.value = 'Could not save your changes.'
  } finally {
    saving.value = false
  }
}
</script>
