<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Form.vue -->
<template>
  <form class="workspace-form" @submit.prevent="save" @keydown.esc="!busy && cancel()">
    <UFormField label="Menu name" required>
      <UInput class="field" size="xl" :model-value="name ?? menu?.name" @update:model-value="name = $event" :disabled="busy" maxlength="80" required />
    </UFormField>
    <UFormField label="Description" hint="Optional">
      <UTextarea class="field" size="xl" :model-value="description ?? menu?.description" @update:model-value="description = $event" maxlength="500" :disabled="busy" autoresize />
    </UFormField>
    <div class="workspace-actions">
      <UButton size="xl" type="submit" :label="menu ? 'Save details' : 'Create Menu'" :loading="busy" color="neutral" :disabled="busy || !canSave" />
      <UButton size="xl" label="Cancel" color="neutral" variant="ghost" :disabled="busy" @click="cancel" />
    </div>
  </form>
</template>

<script setup lang="ts">
import type { MenuChanges, MenuCommand } from '../shared/menu.command'
import type { Menu } from '../shared/menu.model'

const props = defineProps<{ busy: boolean } & ({
  menu: Menu
  changes: Pick<MenuChanges, 'name' | 'description'>
  save: (command: MenuCommand) => Promise<boolean>
} | {
  menu?: never
  create: (fields: Pick<Menu, 'name' | 'description'>) => Promise<boolean>
})>()
const emit = defineEmits<{ close: [] }>()
const name = defineModel<string>('name')
const description = defineModel<string>('description')
const canSave = computed(() => props.menu
  ? props.changes.name !== '' && Object.keys(props.changes).length > 0
  : !!name.value?.trim())

function cancel() {
  name.value = undefined
  description.value = undefined
  emit('close')
}

async function save() {
  if (props.busy || !canSave.value) return
  const saved = props.menu
    ? await props.save({ action: 'edit', ...props.changes })
    : await props.create({ name: name.value?.trim() ?? '', description: description.value?.trim() ?? '' })
  if (saved) cancel()
}
</script>
