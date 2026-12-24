<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Form.vue -->
<template>
  <UForm class="workspace-form" :state="fields" @submit="save">
    <UFormField label="Name" required>
      <UInput v-model="fields.name" class="field" maxlength="80" required autofocus :disabled="saving" />
    </UFormField>
    <UFormField label="Description">
      <UTextarea v-model="fields.description" class="field" maxlength="500" autoresize :disabled="saving" />
    </UFormField>
    <UAlert v-if="failed" color="error" title="Could not save. Please try again." />
    <div class="workspace-actions">
      <UButton type="submit" color="neutral" label="Save" :loading="saving" :disabled="!fields.name.trim() || unchanged" />
      <UButton color="neutral" label="Cancel" variant="ghost" :disabled="saving" @click="emit('close')" />
    </div>
  </UForm>
</template>

<script setup lang="ts">
import type { Menu } from '../shared/menu.model'

const props = defineProps<{
  value?: { name: string; description?: string }
  submit: (fields: Pick<Menu, 'name' | 'description'>) => Promise<boolean>
}>()
const emit = defineEmits<{ close: [] }>()
const initial = { name: props.value?.name ?? '', description: props.value?.description ?? '' }
const fields = reactive({ ...initial })
const unchanged = computed(() => fields.name.trim() === initial.name && fields.description.trim() === initial.description)
const saving = ref(false)
const failed = ref(false)

async function save() {
  if (saving.value || unchanged.value || !fields.name.trim()) return
  saving.value = true
  try {
    if (await props.submit({ name: fields.name.trim(), description: fields.description.trim() })) emit('close')
  } catch {
    failed.value = true
  } finally {
    saving.value = false
  }
}
</script>
