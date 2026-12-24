<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Items.vue -->
<template>
  <div class="workspace-form">
    <UModal title="New section" :dismissible="false" :close="false">
      <UButton label="New section" color="neutral" variant="outline" class="justify-self-start" :disabled="busy" />
      <template #body="{ close }">
        <KitchenMenuForm :submit="fields => save({ action: 'createSection', ...fields })" @close="close" />
      </template>
    </UModal>
    <template v-for="{ section, items } in groups" :key="section?.id ?? '/unassigned'">
      <section v-if="section || items.length">
        <div class="workspace-actions">
          <h2 class="text-xl font-semibold wrap-anywhere">{{ section?.name ?? 'Unassigned' }}</h2>
          <template v-if="section">
            <UModal title="Edit section" :dismissible="false" :close="false">
              <UButton icon="i-lucide-pencil" :aria-label="'Edit ' + section.name" color="neutral" variant="ghost" :disabled="busy" />
              <template #body="{ close }">
                <KitchenMenuForm :value="section" :submit="fields => save({ action: 'renameSection', sectionId: section.id, ...fields })" @close="close" />
              </template>
            </UModal>
            <UButton v-for="direction in directions" :key="direction" :icon="'i-lucide-arrow-' + direction"
              :aria-label="'Move ' + section.name + ' ' + direction" color="neutral" variant="ghost"
              :disabled="busy || section === menu.sections?.at(direction === 'up' ? 0 : -1)"
              @click="save({ action: 'moveSection', sectionId: section.id, direction })" />
            <UButton icon="i-lucide-trash-2" :aria-label="'Remove ' + section.name" color="error" variant="ghost"
              :disabled="busy" @click="remove(section)" />
          </template>
        </div>
        <p v-if="section?.description" class="text-muted">{{ section.description }}</p>
        <p v-if="!items.length" class="text-muted">No Items in this section.</p>
        <ul class="divide-y divide-default">
          <li v-for="(row, index) in items" :key="row.id" class="flex items-center gap-1">
            <KitchenMenuItem :row="row" :item="catalogue.get(row.item_id)" :currency="currency"
              :data-menu-item="row.id" :disabled="busy" @click="selected = row" />
            <UButton v-for="direction in directions" :key="direction" :icon="'i-lucide-arrow-' + direction"
              :aria-label="'Move ' + (row.name || catalogue.get(row.item_id)?.name) + ' ' + direction"
              color="neutral" variant="ghost" :disabled="busy || index === (direction === 'up' ? 0 : items.length - 1)"
              @click="save({ action: 'move', menuItemId: row.id, sectionId: section?.id ?? null, direction })" />
          </li>
        </ul>
      </section>
    </template>
    <UEmpty v-if="!menu.items.length && !menu.sections?.length" title="No Items yet" />
    <KitchenMenuItemForm v-if="selected" :row="selected" :item="catalogue.get(selected.item_id)" :standalone="standalone"
      :sections="menu.sections ?? []" :currency="currency" :save="save" @close="selected = undefined" />
  </div>
</template>

<script setup lang="ts">
import type { KitchenItem } from '../../Item/shared/item.model'
import type { MenuCommand } from '../shared/menu.command'
import type { Menu, MenuItem, MenuSection } from '../shared/menu.model'
import { menuGroups } from '../shared/sections'

const props = defineProps<{
  menu: Menu
  catalogue: Map<string, KitchenItem>
  currency?: string
  initialMenuItemId?: string
  standalone?: boolean
  busy: boolean
  save: (command: MenuCommand) => Promise<boolean>
}>()
const directions = ['up', 'down'] as const
const groups = computed(() => menuGroups(props.menu))
const selected = ref<MenuItem>()

onMounted(() => {
  if (props.initialMenuItemId) document.querySelector<HTMLElement>('[data-menu-item="' + CSS.escape(props.initialMenuItemId) + '"]')?.focus()
})

function remove(section: MenuSection) {
  if (window.confirm('Remove “' + section.name + '”? Its Items and prices stay on the Menu.')) {
    void props.save({ action: 'removeSection', sectionId: section.id })
  }
}
</script>
