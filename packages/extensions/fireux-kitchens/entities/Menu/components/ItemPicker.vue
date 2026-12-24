<!-- packages/extensions/fireux-kitchens/entities/Menu/components/ItemPicker.vue -->
<template>
  <div class="workspace-form">
    <UAlert v-if="menu.published" title="New Items appear on this published Menu immediately." />
    <KitchenItemForm v-if="creating" :submit="create" @close="emit('close')" />
    <template v-else>
      <USelectMenu v-if="choices.length" v-model="itemId" :items="choices" label-key="name" value-key="id"
        placeholder="Choose a catalogue Item" aria-label="Catalogue Item" :disabled="saving" class="w-full" />
      <p v-else>No more catalogue Items to add.</p>
      <div class="workspace-actions">
        <UButton v-if="choices.length" label="Add to Menu" color="neutral" :loading="saving" :disabled="!itemId" @click="add" />
        <UButton label="New Item" color="neutral" variant="outline" :disabled="saving" @click="creating = true" />
        <UButton label="Cancel" color="neutral" variant="ghost" :disabled="saving" @click="emit('close')" />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { KitchenItem, KitchenItemFields } from '../../Item/shared/item.model'
import type { MenuCommand } from '../shared/menu.command'
import type { Menu } from '../shared/menu.model'

const props = defineProps<{
  menu: Menu
  catalogue: KitchenItem[]
  create: (fields: KitchenItemFields, signal: AbortSignal) => Promise<void>
  save: (command: MenuCommand) => Promise<boolean>
}>()
const emit = defineEmits<{ close: [] }>()
const choices = computed(() => {
  const placed = new Set(props.menu.items.map(row => row.item_id))
  return props.catalogue.filter(item => !placed.has(item.id)).sort((a, b) => a.name.localeCompare(b.name))
})
const creating = ref(!props.catalogue.length)
const saving = ref(false)
const itemId = ref<string>()

async function add() {
  if (!itemId.value || saving.value) return
  saving.value = true
  if (await props.save({ action: 'add', itemId: itemId.value })) emit('close')
  saving.value = false
}
</script>
