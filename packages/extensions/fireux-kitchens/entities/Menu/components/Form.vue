<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Form.vue -->
<template>
  <form class="workspace-form" @submit.prevent="save" @keydown.esc="!busy && cancel()">
    <UFormField label="Menu name" :hint="locked ? 'Default Menu · locked' : undefined">
      <UInput class="field" size="xl" :model-value="name ?? menu.name" @update:model-value="name = $event" :readonly="locked" :disabled="busy" maxlength="80" required />
    </UFormField>
    <UFormField label="Description">
      <UTextarea class="field" size="xl" :model-value="description ?? menu.description" @update:model-value="description = $event" maxlength="500" :disabled="busy" autoresize />
    </UFormField>
    <div class="workspace-actions">
      <UButton size="xl" type="submit" label="Save details" color="neutral" :disabled="busy || !canSave" />
      <UButton size="xl" label="Cancel" color="neutral" variant="ghost" :disabled="busy" @click="cancel" />
    </div>
  </form>
</template>

<script setup lang="ts">
import { isDefaultMenu } from '../shared/defaults'
import type { Menu, MenuCommand, MenuIdentityChanges } from '../shared/menu.model'

const props = defineProps<{
  menu: Menu & { id: string }
  changes: Pick<MenuIdentityChanges, 'name' | 'description'>
  busy: boolean
  save: (command: MenuCommand) => Promise<boolean>
}>()
const emit = defineEmits<{ close: [] }>()
const name = defineModel<string>('name')
const description = defineModel<string>('description')
const locked = isDefaultMenu(props.menu.id)
const canSave = computed(() => props.changes.name !== '' && Object.keys(props.changes).length > 0)

function cancel() {
  name.value = undefined
  description.value = undefined
  emit('close')
}

async function save() {
  if (props.busy || !canSave.value) return
  if (await props.save({ action: 'edit', ...props.changes })) cancel()
}
</script>
