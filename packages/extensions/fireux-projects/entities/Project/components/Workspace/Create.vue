<!-- packages/extensions/fireux-projects/entities/Project/components/Workspace/Create.vue -->
<template>
  <UCard>
    <template #header>
      <h2>Create a project</h2>
    </template>
    <UForm :state="form" :validate="validate" @submit="emit('submit', { ...form })">
      <UFormField label="Name" name="name" required>
        <UInput v-model="form.name" :maxlength="entityNameLimit" />
      </UFormField>
      <UFormField label="Description (optional)" name="description">
        <UTextarea v-model="form.description" :maxlength="entityDescriptionLimit" />
      </UFormField>
      <UButton type="submit" label="Create project" />
    </UForm>
  </UCard>
</template>

<script setup lang="ts">
import type { ProjectCreate } from '../../shared/project.model'

const emit = defineEmits<{ submit: [input: ProjectCreate] }>()
const form = reactive({ name: '', description: '' })

function validate(state: typeof form) {
  return !state.name.trim() || state.name.trim().length > entityNameLimit
    ? [{ name: 'name', message: `Enter a project name of up to ${entityNameLimit} characters.` }]
    : []
}
</script>
