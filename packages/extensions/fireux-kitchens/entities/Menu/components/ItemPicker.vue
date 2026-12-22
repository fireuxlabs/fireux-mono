<!-- packages/extensions/fireux-kitchens/entities/Menu/components/ItemPicker.vue -->
<template>
  <UFormField v-if="choices.length" label="Item">
    <USelectMenu
      v-model="selectedId"
      :items="choices"
      value-key="value"
      placeholder="Select an Item"
      :disabled="busy"
    />
  </UFormField>
  <UButton v-if="choices.length" label="Add Item" :disabled="busy || !selectedId" @click="addItem" />
</template>

<script setup lang="ts">
import type { KitchenItem } from '../../Kitchen/records/Item/shared/item.model'
import type { MenuCommand } from '../shared/menu.command'
import type { MenuItem } from '../shared/menu.model'

const props = defineProps<{
  catalogue: Map<string, KitchenItem>
  items: MenuItem[]
  busy: boolean
  save: (command: MenuCommand) => Promise<boolean>
}>()

const emit = defineEmits<{ added: [] }>()
const selectedId = ref<string>()
const choices = computed(() => {
  const placed = new Set(props.items.map(item => item.item_id))
  return Array.from(props.catalogue.values())
    .filter(item => !placed.has(item.id))
    .map(item => ({ label: item.available ? item.name : item.name + ' · Sold out', value: item.id }))
})

async function addItem() {
  if (!props.busy && selectedId.value && await props.save({ action: 'add', itemId: selectedId.value })) {
    selectedId.value = undefined
    emit('added')
  }
}
</script>
