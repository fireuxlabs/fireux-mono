<!-- packages/extensions/fireux-properties/entities/Property/components/Workspace/Create.vue -->
<template>
  <UCard>
    <template #header>
      <h2>Create a property</h2>
    </template>
    <UForm :disabled="loading" :state="form" :validate="validate" @submit="emit('submit', { ...form })">
      <UFormField label="Name" name="name" required>
        <UInput v-model="form.name" :maxlength="entityNameLimit" />
      </UFormField>
      <UFormField label="Description (optional)" name="description">
        <UTextarea v-model="form.description" :maxlength="entityDescriptionLimit" />
      </UFormField>
      <UButton type="submit" :loading="loading" label="Create property" />
    </UForm>
  </UCard>
</template>

<script setup lang="ts">
import type { PropertyCreate } from '../../shared/property.model'

defineProps<{ loading: boolean }>()
const emit = defineEmits<{ submit: [input: Required<PropertyCreate>] }>()
const form = reactive({ name: '', description: '' })

function validate(state: typeof form) {
  const result = readEntityFields(state)
  return 'error' in result ? [{ name: 'name', message: result.error }] : []
}
</script>
