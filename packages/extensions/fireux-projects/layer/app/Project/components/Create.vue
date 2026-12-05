<template>
  <UCard>
    <template #header>
      <h2>Create a project</h2>
    </template>
    <UForm :state="form" :validate="validate" :disabled="submitting" @submit="submit">
      <UFormField label="Name" name="name" required>
        <UInput v-model="form.name" maxlength="80" />
      </UFormField>
      <UFormField label="Description (optional)" name="description">
        <UTextarea v-model="form.description" maxlength="500" />
      </UFormField>
      <p v-if="failed" role="alert">Could not create the project.</p>
      <UButton type="submit" label="Create project" :loading="submitting" />
    </UForm>
  </UCard>
</template>

<script setup lang="ts">
import type { ProjectCreationInput } from '../composables/useProject'

const props = defineProps<{
  createProject: (input: ProjectCreationInput) => Promise<boolean>
  submitting: boolean
}>()
const form = reactive({ name: '', description: '' })
const failed = ref(false)

function validate(state: typeof form) {
  return !state.name.trim() || state.name.trim().length > 80
    ? [{ name: 'name', message: 'Enter a project name of up to 80 characters.' }]
    : []
}

async function submit() {
  if (props.submitting) return
  failed.value = false

  try {
    if (await props.createProject(form)) {
      form.name = ''
      form.description = ''
    }
  } catch {
    failed.value = true
  }
}
</script>
