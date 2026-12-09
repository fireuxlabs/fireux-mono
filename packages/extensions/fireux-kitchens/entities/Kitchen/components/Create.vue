<template>
  <UCard>
    <template #header>
      <h2>Create a kitchen</h2>
    </template>
    <UForm :state="form" :validate="validate" :disabled="submitting" @submit="submit">
      <UFormField label="Name" name="name" required>
        <UInput v-model="form.name" maxlength="80" />
      </UFormField>
      <UFormField label="Description (optional)" name="description">
        <UTextarea v-model="form.description" maxlength="500" />
      </UFormField>
      <p v-if="failed" role="alert">Could not create the kitchen.</p>
      <UButton type="submit" label="Create kitchen" :loading="submitting" />
    </UForm>
  </UCard>
</template>

<script setup lang="ts">
import type { KitchenCreationInput } from '../composables/useKitchen'

const props = defineProps<{
  create: (input: KitchenCreationInput) => Promise<{ id: string } | undefined>
  submitting: boolean
}>()
const emit = defineEmits<{ created: [id: string] }>()
const form = reactive({ name: '', description: '' })
const failed = ref(false)

function validate(state: typeof form) {
  return !state.name.trim() || state.name.trim().length > 80
    ? [{ name: 'name', message: 'Enter a kitchen name of up to 80 characters.' }]
    : []
}

async function submit() {
  failed.value = false
  try {
    const kitchen = await props.create(form)
    if (!kitchen) return
    form.name = ''
    form.description = ''
    emit('created', kitchen.id)
  } catch {
    failed.value = true
  }
}
</script>
