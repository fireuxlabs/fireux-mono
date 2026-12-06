<template>
  <UCard>
    <template #header>
      <h2>Edit Kitchen information</h2>
    </template>

    <UForm :state="form" :disabled="saving" @submit="save">
      <UFormField label="Name" name="name" required>
        <UInput v-model="form.name" maxlength="80" />
      </UFormField>
      <UFormField label="Description" name="description">
        <UTextarea v-model="form.description" maxlength="500" />
      </UFormField>
      <UFormField label="Slug" name="slug">
        <UInput v-model="form.slug" maxlength="80" placeholder="la-tapberne" />
      </UFormField>
      <UFormField label="Currency" name="currency">
        <UInput v-model="form.currency" maxlength="3" placeholder="CHF" :readonly="isCurrency(initial.currency)" />
      </UFormField>
      <UFormField label="Visibility" name="visible">
        <USelect v-model="form.visibility" :items="visibilityOptions" />
      </UFormField>

      <p v-if="error" role="alert">{{ error }}</p>
      <UFieldGroup>
        <UButton type="button" label="Cancel" color="neutral" variant="ghost" @click="emit('cancel')" />
        <UButton type="submit" label="Save changes" :disabled="!dirty" :loading="saving" />
      </UFieldGroup>
    </UForm>
  </UCard>
</template>

<script setup lang="ts">
import { isCurrency } from 'fireux-core/currency'
import type { KitchenChanges } from '../composables/useKitchen'
const props = defineProps<{
  kitchen: { id: string; name: string; description: string; slug?: string; currency?: string; visible?: boolean }
  update: (changes: KitchenChanges) => Promise<boolean>
  saving: boolean
}>()
const emit = defineEmits<{ saved: []; cancel: [] }>()
const initial = {
  name: props.kitchen.name,
  description: props.kitchen.description,
  slug: props.kitchen.slug ?? '',
  currency: props.kitchen.currency ?? '',
  visibility: props.kitchen.visible === undefined ? 'unset' : props.kitchen.visible ? 'visible' : 'hidden',
}
const form = reactive({ ...initial })
const visibilityOptions = [
  { label: 'Not set', value: 'unset', disabled: initial.visibility !== 'unset' },
  { label: 'Visible', value: 'visible' },
  { label: 'Hidden', value: 'hidden' },
]
const changes = computed(() => ({
  ...(form.name !== initial.name && { name: form.name }),
  ...(form.description !== initial.description && { description: form.description }),
  ...(form.slug !== initial.slug && { slug: form.slug }),
  ...(form.currency !== initial.currency && { currency: form.currency }),
  ...(form.visibility !== initial.visibility && form.visibility !== 'unset' && { visible: form.visibility === 'visible' }),
}))
const dirty = computed(() => Object.keys(changes.value).length > 0)
const error = ref('')

async function save() {
  if (!dirty.value || props.saving) return

  error.value = ''
  try {
    if (await props.update(changes.value)) emit('saved')
  } catch (cause) {
    const response = cause as { statusCode?: number; statusMessage?: string }
    error.value = ([400, 409].includes(response.statusCode ?? 0) && response.statusMessage)
      || 'Could not save Kitchen changes.'
  }
}
</script>
