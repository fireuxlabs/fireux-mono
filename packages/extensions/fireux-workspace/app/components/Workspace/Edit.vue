<!-- packages/extensions/fireux-workspace/app/components/Workspace/Edit.vue -->
<template>
  <template v-if="!draft">
    <p v-if="entity.description" class="workspace-description">{{ entity.description }}</p>
    <div class="workspace-buttons">
      <UButton
        ref="editButton"
        color="neutral"
        variant="outline"
        size="xl"
        icon="i-lucide-pencil"
        label="Edit"
        @click="draft = { name: entity.name, description: entity.description }"
      />
    </div>
  </template>
  <UForm v-else class="workspace-fields" :state="draft" :disabled="saving" @submit="save">
    <UFormField label="Name" name="name" required>
      <UInput v-model="draft.name" class="workspace-input" size="xl" color="neutral" autofocus :maxlength="entityNameLimit">
        <template #trailing>
          <UAvatar v-if="draft.name.trim()" :alt="draft.name" size="xs" class="record-monogram" aria-hidden="true" />
        </template>
      </UInput>
    </UFormField>
    <UFormField label="Description" hint="Optional" name="description">
      <UTextarea v-model="draft.description" class="workspace-input" size="xl" color="neutral" :rows="4" :maxlength="entityDescriptionLimit" />
    </UFormField>
    <UAlert v-if="error" color="error" :title="error" />
    <div class="workspace-buttons">
      <UButton type="submit" color="neutral" size="xl" icon="i-lucide-check" label="Save" :loading="saving" />
      <UButton type="button" color="neutral" variant="outline" size="xl" label="Cancel" @click="cancel" />
    </div>
  </UForm>
</template>

<script setup lang="ts">
import type { WorkspaceEntity } from '../../../shared/entity'

const { id, entity, update } = defineProps<{
  id: string
  entity: WorkspaceEntity
  update: (id: string, changes: Partial<WorkspaceEntity>, signal: AbortSignal) => Promise<unknown>
}>()
const editButton = useTemplateRef('editButton')
const draft = ref<WorkspaceEntity>()
const saving = ref(false)
const error = ref('')
const request = new AbortController()
onScopeDispose(() => request.abort())

function cancel() {
  draft.value = undefined
  error.value = ''
  nextTick(() => editButton.value?.$el.focus())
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
