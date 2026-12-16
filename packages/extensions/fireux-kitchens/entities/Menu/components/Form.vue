<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Form.vue -->
<template>
  <form class="workspace-form" @submit.prevent="save" @keydown.esc="!busy && cancel()">
    <UFormField label="Menu name" :hint="locked ? 'Default Menu · locked' : undefined">
      <UInput class="field" size="xl" v-model="name" :readonly="locked" :disabled="busy" maxlength="80" required />
    </UFormField>
    <UFormField label="Description">
      <UTextarea class="field" size="xl" v-model="description" maxlength="500" :disabled="busy" autoresize />
    </UFormField>
    <div class="workspace-actions">
      <UButton size="xl" type="submit" label="Save details" color="neutral" :disabled="busy || !name.trim() || !changed" />
      <UButton size="xl" label="Cancel" color="neutral" variant="ghost" :disabled="busy" @click="cancel" />
    </div>
  </form>
</template>

<script setup lang="ts">
import { isDefaultMenu } from '../shared/defaults'
import type { Menu, MenuChanges } from '../shared/menu.model'

const props = defineProps<{
  menu: Menu & { id: string }
  busy: boolean
  save: (changes: MenuChanges) => Promise<boolean>
}>()
const emit = defineEmits<{ close: [] }>()
const name = defineModel<string>('name', { required: true })
const description = defineModel<string>('description', { required: true })
const locked = isDefaultMenu(props.menu.id)
const changed = computed(() => name.value !== props.menu.name || description.value !== props.menu.description)

function cancel() {
  name.value = props.menu.name
  description.value = props.menu.description
  emit('close')
}

async function save() {
  if (!changed.value || !name.value.trim()) return
  if (await props.save({ action: 'edit', ...(!locked && { name: name.value }), description: description.value })) cancel()
}
</script>
