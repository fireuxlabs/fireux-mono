<!-- packages/extensions/fireux-projects/entities/Project/components/Create.vue -->
<template>
  <UCard>
    <template #header>
      <h2>Create a project</h2>
    </template>
    <UForm :state="form" :validate="validate" :disabled="submitting" @submit="submit">
      <UFormField label="Name" name="name" required>
        <UInput v-model="form.name" :maxlength="workspaceNameLimit" />
      </UFormField>
      <UFormField label="Description (optional)" name="description">
        <UTextarea v-model="form.description" :maxlength="workspaceDescriptionLimit" />
      </UFormField>
      <p v-if="failed" role="alert">Could not create the project.</p>
      <UButton type="submit" label="Create project" :loading="submitting" />
    </UForm>
  </UCard>
</template>

<script setup lang="ts">
import { workspaceDescriptionLimit, workspaceNameLimit } from 'fireux-workspace/entity'
import type { ProjectCreationInput } from '../composables/useProject'

const props = defineProps<{
  createProject: (input: ProjectCreationInput) => Promise<{ id: string } | undefined>
  submitting: boolean
}>()
const emit = defineEmits<{ created: [id: string] }>()
const form = reactive({ name: '', description: '' })
const failed = ref(false)

function validate(state: typeof form) {
  return !state.name.trim() || state.name.trim().length > workspaceNameLimit
    ? [{ name: 'name', message: `Enter a project name of up to ${workspaceNameLimit} characters.` }]
    : []
}

async function submit() {
  if (props.submitting) return
  failed.value = false

  try {
    const project = await props.createProject(form)
    if (project) emit('created', project.id)
  } catch {
    failed.value = true
  }
}
</script>
