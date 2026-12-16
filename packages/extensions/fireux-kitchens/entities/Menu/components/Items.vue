<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Items.vue -->
<template>
  <div class="composition">
    <nav aria-label="Menu sections">
      <div class="index">
        <span class="workspace-label">Sections</span>
        <button
          v-for="entry in destinations" :key="entry.id ?? ''"
          type="button" :aria-pressed="entry.value === index" :aria-label="entry.label"
          :disabled="busy || !!editing" @click="select(entry.value)"
        >
          {{ entry.name }}
          <small>{{ entry.count }}{{ entry.dirty ? ' •' : '' }}</small>
        </button>
      </div>
      <div class="jump">
        <USelect
          v-if="groups.length > 1" aria-label="Jump to section" :items="destinations"
          :model-value="index" :disabled="busy || !!editing" size="xl"
          @update:model-value="select($event)"
        />
        <span v-else>Sections</span>
        <UFieldGroup v-if="groups.length > 1">
          <UButton size="xl" icon="i-lucide-chevron-left" aria-label="Previous section" color="neutral" variant="outline"
            :disabled="busy || !!editing || index === 0" @click="select(index - 1)" />
          <UButton size="xl" icon="i-lucide-chevron-right" aria-label="Next section" color="neutral" variant="outline"
            :disabled="busy || !!editing || index === groups.length - 1" @click="select(index + 1)" />
        </UFieldGroup>
      </div>
      <UButton aria-label="Add section" icon="i-lucide-plus" size="xl" variant="outline" color="neutral" :disabled="busy || !!editing" @click="begin('createSection')">
        <span class="add">Section</span>
      </UButton>
    </nav>
    <div class="placements">
      <form v-if="editing" class="workspace-form section-form" @submit.prevent="submit" @keydown.esc="!busy && finish()">
        <UFormField :label="editing === 'createSection' ? 'New section' : 'Section name'">
          <UInput v-model="name" class="field" size="xl" aria-label="Section name" required maxlength="80" :disabled="busy" autofocus />
        </UFormField>
        <div class="workspace-actions">
          <UButton size="xl" type="submit" :label="editing === 'createSection' ? 'Create section' : 'Rename'" color="neutral" :disabled="busy || !name.trim()" />
          <UButton size="xl" label="Cancel" variant="ghost" color="neutral" :disabled="busy" @click="finish" />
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
        <small v-if="currency && group.items.length">{{ currency }}</small>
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
    </div>
  </div>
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
const destinations = computed(() => groups.value.map(({ section, items }, value) => {
  const name = section?.name ?? 'Unassigned'
  const dirty = items.some(item => prices.value[item.item_id])
  return {
    id: section?.id, name, value, count: items.length, dirty,
    label: name + ' · ' + items.length + (dirty ? ' · Unsaved' : ''),
  }
}))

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
.composition { display: grid; grid-template-columns: minmax(9.5rem, .44fr) minmax(0, 1.05fr); gap: 2.5cqi; }
nav { position: sticky; align-self: start; top: 0; display: grid; gap: .5rem; }
.index { display: grid; gap: .35rem; max-height: calc(100dvh - 13rem); overflow: auto; }
.index > span, .index button { padding: .65rem .75rem; }
.index button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: .5rem;
  text-align: left;
  cursor: pointer;
  border-radius: calc(2 * var(--ui-radius));
  overflow-wrap: anywhere;
  font-size: .9rem;
  font-weight: 550;
}
.index button:hover { background: var(--ui-bg-muted); }
.index button[aria-pressed=true] { background: var(--ui-bg-elevated); }
.index button:disabled { opacity: .65; cursor: default; }
.index button:focus-visible { outline-offset: -3px; }
.jump { display: none; }
.actions, footer, .section-title { display: flex; align-items: center; gap: .5rem; }
.actions, footer { flex-wrap: wrap; margin-top: 1rem; }
.section-title { margin-bottom: .65rem; }
h3 { font-size: 1.5rem; font-weight: 600; letter-spacing: -.035em; overflow-wrap: anywhere; }
small { margin-left: auto; white-space: nowrap; }
.section-form, .empty {
  margin-block: .65rem;
  padding: 1rem;
  background: var(--ui-bg-muted);
  border-radius: calc(2 * var(--ui-radius));
}
p, small { color: var(--ui-text-toned); font-size: .875rem; }
p { margin-top: .45rem; }
.empty { padding: 2rem 1.25rem; }
.empty > span { display: block; font-size: 1.5rem; margin-bottom: 1rem; }
@container (max-width: 65rem) {
  .composition { grid-template-columns: minmax(0, 1fr); gap: .75rem; }
  nav, .jump { display: flex; align-items: center; gap: .5rem; min-width: 0; }
  nav { z-index: 1; background: var(--ui-bg); padding-block: .5rem; }
  .index { display: none; }
  .jump, .jump > :first-child { flex: 1; min-width: 0; }
  .add { display: none; }
}
@container (max-width: 47.5rem) {
  nav { top: 4rem; }
  h3 { font-size: 1.3rem; }
}
</style>
