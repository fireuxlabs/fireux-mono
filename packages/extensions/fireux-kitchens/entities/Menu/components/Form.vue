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
      <UButton type="button" color="neutral" label="Cancel" variant="ghost" :disabled="saving" @click="emit('close')" />
    </div>
  </UForm>
</template>

<script setup lang="ts">
import type { Menu } from '../shared/menu.model'

const props = defineProps<{
  value?: { name: string; description?: string }
  submit: (fields: Pick<Menu, 'name' | 'description'>, signal: AbortSignal) => Promise<boolean>
}>()
const emit = defineEmits<{ close: [] }>()
const initial = { name: props.value?.name ?? '', description: props.value?.description ?? '' }
const fields = reactive({ ...initial })
const unchanged = computed(() => fields.name.trim() === initial.name && fields.description.trim() === initial.description)
const saving = ref(false)
defineExpose({ saving })
const failed = ref(false)
const request = new AbortController()
onScopeDispose(() => request.abort())

async function save() {
  if (saving.value || unchanged.value || !fields.name.trim()) return
  saving.value = true
  failed.value = false
  try {
    const saved = await props.submit({ name: fields.name.trim(), description: fields.description.trim() }, request.signal)
    if (saved && !request.signal.aborted) emit('close')
  } catch {
    if (!request.signal.aborted) failed.value = true
  } finally {
    saving.value = false
  }
}
</script>
