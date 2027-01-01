<!-- packages/extensions/fireux-workspace/app/components/Workspace/Create.vue -->
<template>
  <UCard class="workspace-sheet">
    <div class="workspace-stack">
      <h1 class="workspace-new">Create a {{ label }}</h1>
      <UForm class="workspace-fields" :disabled="loading" :state="form" :validate="validate" @submit="emit('submit', { ...form })">
        <UFormField label="Name" name="name" required :help="`Up to ${entityNameLimit} characters`">
          <UInput v-model="form.name" class="workspace-input" size="xl" color="neutral" :maxlength="entityNameLimit">
            <template #trailing>
              <UAvatar v-if="form.name.trim()" :alt="form.name" size="xs" class="record-monogram" aria-hidden="true" />
            </template>
          </UInput>
        </UFormField>
        <UFormField label="Description" hint="Optional" name="description">
          <UTextarea v-model="form.description" class="workspace-input" size="xl" color="neutral" :rows="4" autoresize :maxrows="12" :maxlength="entityDescriptionLimit" />
        </UFormField>
        <div class="workspace-buttons">
          <UButton type="submit" color="neutral" size="xl" icon="i-lucide-plus" :loading="loading" :label="`Create ${label}`" />
        </div>
      </UForm>
    </div>
  </UCard>
</template>

<script setup lang="ts">
import type { WorkspaceEntity } from '../../../shared/entity'

defineProps<{ label: string; loading: boolean }>()
const emit = defineEmits<{ submit: [input: WorkspaceEntity] }>()
const form = reactive({ name: '', description: '' })

function validate(state: typeof form) {
  const result = readEntityFields(state)
  return 'error' in result ? [{ name: 'name', message: result.error }] : []
}
</script>
