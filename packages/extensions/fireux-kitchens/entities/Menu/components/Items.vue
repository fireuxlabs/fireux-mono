<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Items.vue -->
<template>
  <nav aria-label="Menu sections">
    <USelect
      v-if="groups.length > 1" aria-label="Jump to section" icon="i-lucide-list" :items="destinations"
      :model-value="index" :disabled="busy || !!editing"
      @update:model-value="select($event)"
    >
      {{ section ? `Section ${index + 1} of ${groups.length - 1}` : 'Unassigned' }}
    </USelect>
    <span v-else>Sections</span>
    <UFieldGroup v-if="groups.length > 1">
      <UButton icon="i-lucide-chevron-left" aria-label="Previous section" color="neutral" variant="outline"
        :disabled="busy || !!editing || index === 0" @click="select(index - 1)" />
      <UButton icon="i-lucide-chevron-right" aria-label="Next section" color="neutral" variant="outline"
        :disabled="busy || !!editing || index === groups.length - 1" @click="select(index + 1)" />
    </UFieldGroup>
    <UButton label="Section" aria-label="Add section" icon="i-lucide-plus" variant="soft" color="neutral" :disabled="busy || !!editing" @click="begin('createSection')" />
  </nav>

  <form v-if="editing" class="section-form" @submit.prevent="submit" @keydown.esc="!busy && finish()">
    <UFormField :label="editing === 'createSection' ? 'New section' : 'Section name'">
      <UInput v-model="name" aria-label="Section name" required maxlength="80" :disabled="busy" autofocus />
    </UFormField>
    <div class="actions">
      <UButton type="submit" :label="editing === 'createSection' ? 'Create section' : 'Rename'" color="neutral" :disabled="busy || !name.trim()" />
      <UButton label="Cancel" variant="ghost" color="neutral" :disabled="busy" @click="finish" />
    </div>
    <template v-if="editing === 'renameSection' && section">
      <div class="actions">
        <UFieldGroup>
          <UButton icon="i-lucide-arrow-up" aria-label="Move section up" color="neutral" variant="outline" :disabled="busy || !index"
            @click="save({ action: 'moveSection', sectionId: section.id, direction: 'up' })" />
          <UButton icon="i-lucide-arrow-down" aria-label="Move section down" color="neutral" variant="outline" :disabled="busy || index === groups.length - 2"
            @click="save({ action: 'moveSection', sectionId: section.id, direction: 'down' })" />
        </UFieldGroup>
        <UButton label="Remove section" color="error" variant="ghost" :disabled="busy" @click="remove" />
      </div>
      <p>Removing the section returns its Items to Unassigned with their prices intact.</p>
    </template>
  </form>

  <div v-if="section || menu.items.length || menu.sections?.length" class="section-title">
    <h3>{{ section?.name ?? 'Unassigned' }}</h3>
    <UButton v-if="section" aria-label="Edit section" icon="i-lucide-pencil" size="sm" variant="ghost" color="neutral" :disabled="busy || !!editing" @click="begin('renameSection')" />
    <small v-if="currency && group.items.length">Price · {{ currency }}</small>
  </div>
  <div v-if="!group.items.length" class="empty">
    <UIcon name="i-lucide-utensils" />
    <strong>{{ emptyTitle }}</strong>
    <p v-if="menu.items.length">Choose ••• beside an Item to move it {{ section ? 'here' : 'back to Unassigned' }}.</p>
    <p v-else-if="automatic">Items in the {{ automatic.name }} category appear here automatically.</p>
    <p v-else>Select an Item from your Kitchen catalogue below.</p>
  </div>
  <KitchenMenuItem
    v-for="(row, position) in group.items" :key="row.item_id"
    v-model="prices[row.item_id]"
    :row="row" :item="catalogue.get(row.item_id)" :choices="destinations" :section-index="index"
    :automatic="!!automatic" :first="position === 0" :last="position === group.items.length - 1"
    :currency="currency" :busy="busy" :save="save"
  />
  <div v-if="!automatic" class="actions">
    <KitchenMenuItemPicker :catalogue="catalogue" :items="menu.items" :busy="busy || !!editing" :save="save" @added="active = ''" />
  </div>
  <footer>
    <UButton to="/workspace/items" label="Item catalogue" color="neutral" variant="link" trailing-icon="i-lucide-arrow-up-right" />
    <UButton v-if="!currency" to="/workspace/identity" variant="link" label="Set Kitchen currency to price Items" />
  </footer>
</template>

<script setup lang="ts">
import type { KitchenItem } from '../../Kitchen/records/Item/shared/item.model'
import type { Menu, MenuChanges } from '../shared/menu.model'
import { defaultMenus } from '../shared/defaults'
import { menuGroups } from '../shared/sections'
import type { PriceDraft } from './Item.vue'

const props = defineProps<{
  menu: Menu & { id: string }
  catalogue: Map<string, KitchenItem>
  currency?: string
  busy: boolean
  save: (changes: MenuChanges) => Promise<boolean>
}>()
const prices = defineModel<Record<string, PriceDraft | undefined>>('prices', { required: true })
const active = defineModel<string>('active', { required: true })
const editing = defineModel<'createSection' | 'renameSection'>('editing')
const name = defineModel<string>('sectionName', { required: true })
const automatic = defaultMenus.find(row => row.id === props.menu.id)
const groups = computed(() => menuGroups(props.menu))
const index = computed(() => Math.max(0, groups.value.findIndex(g => (g.section?.id ?? '') === active.value)))
const group = computed(() => groups.value[index.value]!)
const section = computed(() => group.value.section)
const emptyTitle = computed(() => section.value ? 'No Items in this section' : props.menu.items.length ? 'All Items assigned' : 'No Items yet')
const destinations = computed(() => groups.value.map(({ section, items }, value) => ({
  label: (section?.name ?? 'Unassigned') + ' · ' + items.length + (items.some(item => prices.value[item.item_id]) ? ' · Unsaved' : ''),
  id: section?.id,
  value,
})))

function select(position: number) {
  active.value = groups.value[position]?.section?.id ?? ''
}

function begin(action: 'createSection' | 'renameSection') {
  name.value = action === 'renameSection' ? section.value!.name : ''
  editing.value = action
}

function finish() {
  editing.value = undefined
  name.value = ''
}

async function submit() {
  if (!editing.value || !name.value.trim()) return
  const creating = editing.value === 'createSection'
  if (await props.save(creating
    ? { action: 'createSection', name: name.value }
    : { action: 'renameSection', sectionId: active.value, name: name.value })) {
    if (creating) active.value = props.menu.sections!.at(-1)!.id
    finish()
  }
}

async function remove() {
  if (await props.save({ action: 'removeSection', sectionId: active.value })) {
    active.value = ''
    finish()
  }
}
</script>

<style scoped>
nav, .actions, footer, .section-title {
  display: flex;
  align-items: center;
  gap: .55rem;
}
nav { position: sticky; top: 0; z-index: 1; background: var(--ui-bg); padding: .55rem 0; }
nav > :first-child { flex: 1; min-width: 0; }
.actions, footer { flex-wrap: wrap; margin-top: 1rem; }
.section-title { margin: .85rem 0 .65rem; }
h3 { font-size: 1.5rem; font-weight: 600; letter-spacing: -.035em; overflow-wrap: anywhere; }
small { margin-left: auto; white-space: nowrap; }
.section-form, .empty {
  margin-top: .65rem;
  padding: 1.1rem;
  background: var(--ui-bg-muted);
  border-radius: var(--ui-radius);
}
p, small { color: var(--ui-text-toned); font-size: .875rem; }
p { margin-top: .45rem; }
.empty { padding: 2rem 1.25rem; }
.empty > span { display: block; font-size: 1.5rem; margin-bottom: 1rem; }
@container studio (max-width: 52rem) {
  nav { top: 4.45rem; }
}
@container studio (max-width: 32rem) {
  nav { gap: .3rem; }
  h3 { font-size: 1.2rem; }
  nav button, nav [role=combobox] { min-height: 2.6rem; }
}
</style>
