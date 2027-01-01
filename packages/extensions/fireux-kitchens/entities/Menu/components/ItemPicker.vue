<!-- packages/extensions/fireux-kitchens/entities/Menu/components/ItemPicker.vue -->
<template>
  <div class="workspace-form">
    <UProgress v-if="status === 'pending'" aria-label="Loading items" />
    <UAlert v-else-if="error" color="neutral" title="Could not load this Kitchen’s catalogue." />
    <KitchenItemForm v-else-if="creating" :submit="create" @close="emit('close')" />
    <template v-else>
      <UAlert v-if="failed" color="error" title="Could not add the Item. Check access and try again." />
      <USelectMenu v-if="choices.length" v-model="itemId" :items="choices" size="xl" color="neutral" label-key="name" value-key="id"
        placeholder="Choose a catalogue item" aria-label="Catalogue item" :disabled="saving" class="field">
        <template v-if="selected" #default>
          <UAvatar :src="selected.image" :alt="selected.name" size="lg" aria-hidden="true" />
          <span class="selected-name">{{ selected.name }}</span>
        </template>
      </USelectMenu>
      <p v-else>No more catalogue items to add.</p>
      <template v-if="selected">
        <KitchenItemPill :item="selected" facts-only />
        <p v-if="selected.description" class="item-copy">{{ selected.description }}</p>
      </template>
      <div class="workspace-actions picker-actions">
        <UButton v-if="choices.length" label="Add to menu" size="xl" color="neutral" :loading="saving" :disabled="!selected" @click="add" />
        <UButton label="New item" icon="i-lucide-plus" size="xl" color="neutral" variant="outline" :disabled="saving" @click="creating = true" />
        <UButton label="Cancel" color="neutral" variant="ghost" :disabled="saving" @click="emit('close')" />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { ItemCreate } from '../../Item/shared/item.model'
import type { MenuComposition } from '../shared/menu.command'
import type { Menu } from '../shared/menu.model'

const props = defineProps<{
  menu: Menu
  kitchenId: string
  save: (command: MenuComposition) => Promise<boolean>
}>()
const emit = defineEmits<{ close: [] }>()
const { data: catalogue, status, error } = useItem(() => props.kitchenId).read()
const choices = computed(() => {
  const placed = new Set(props.menu.items.map(row => row.item_id))
  return (catalogue.value ?? []).filter(item => !placed.has(item.id)).sort((a, b) => a.name.localeCompare(b.name))
})
const creating = ref(false)
const saving = ref(false)
const failed = ref(false)
const itemId = ref<string>()
const selected = computed(() => choices.value.find(item => item.id === itemId.value))

async function create(fields: ItemCreate) {
  if (!await props.save({ action: 'createItem', fields })) throw new Error('Item could not be added.')
}

async function add() {
  if (!itemId.value || saving.value) return
  saving.value = true
  failed.value = !await props.save({ action: 'add', itemId: itemId.value })
  if (!failed.value) emit('close')
  saving.value = false
}
</script>

<style scoped>
.selected-name { white-space: normal; text-align: start; overflow-wrap: anywhere; }
.item-copy { color: var(--ui-text-toned); white-space: pre-line; overflow-wrap: anywhere; }
.picker-actions { border-top: 1px solid var(--ui-border); padding-top: 1rem; }
.picker-actions button { min-height: 2.75rem; }
</style>
