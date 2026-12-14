<!-- packages/extensions/fireux-kitchens/entities/Menu/components/ItemPicker.vue -->
<template>
  <UAlert v-if="failed" color="error" title="Could not load Items." />
  <UButton v-else-if="catalogue && !catalogue.length" to="/workspace/items" label="Create your first Item" />
  <UFormField v-else label="Item">
    <USelectMenu
      v-model="selectedId"
      :items="choices"
      value-key="value"
      placeholder="Select an Item"
      :disabled="busy || !choices.length"
    />
  </UFormField>
  <UButton label="Add Item" :disabled="busy || !selectedId || failed" @click="addItem" />
</template>

<script setup lang="ts">
import type { KitchenItem } from '../../Kitchen/records/Item/shared/item.model'
import type { MenuChanges, MenuPlacement } from '../server/menu.model'

const props = defineProps<{
  catalogue?: KitchenItem[]
  failed: boolean
  placements: MenuPlacement[]
  busy: boolean
  save: (changes: MenuChanges) => Promise<boolean>
}>()

const selectedId = ref<string>()
const choices = computed(() => {
  const placed = new Set(props.placements.map(item => item.item_id))
  return (props.catalogue ?? [])
    .filter(item => !placed.has(item.id))
    .map(item => ({ label: item.name, value: item.id }))
})

async function addItem() {
  if (selectedId.value && await props.save({ action: 'add', itemId: selectedId.value })) {
    selectedId.value = undefined
  }
}
</script>
