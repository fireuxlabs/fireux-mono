<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Items.vue -->
<template>
  <div class="composition">
    <nav aria-label="Menu sections">
      <div class="index">
        <span class="workspace-label">Sections</span>
        <button
          v-for="entry in destinations" :key="entry.value ?? ''"
          type="button" :aria-pressed="entry.value === active" :aria-label="entry.label"
          :disabled="busy || !!editing" @click="active = entry.value"
        >
          {{ entry.name }}
          <small>{{ entry.count }}{{ entry.dirty ? ' •' : '' }}</small>
        </button>
      </div>
      <div class="jump">
        <USelect
          v-if="groups.length > 1" aria-label="Jump to section" :items="destinations"
          v-model="active" :disabled="busy || !!editing" size="xl"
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
    <div>
      <form v-if="editing" class="workspace-form section-form" @submit.prevent="submit" @keydown.esc="!busy && finish()">
        <UFormField :label="editing === 'createSection' ? 'New section' : 'Section name'">
          <UInput v-model="name" class="field" size="xl" aria-label="Section name" required maxlength="80" :disabled="busy" autofocus />
        </UFormField>
        <UFormField label="Description" hint="Optional">
          <UTextarea v-model="description" class="field" size="xl" aria-label="Section description" maxlength="500" autoresize :disabled="busy" />
        </UFormField>
        <div class="workspace-actions">
          <UButton size="xl" type="submit" :label="editing === 'createSection' ? 'Create section' : 'Save section'" color="neutral" :disabled="busy || !name.trim()" />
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
          <p>Prices stay intact. Only offerings with no other section move to Unassigned.</p>
        </template>
      </form>

      <div v-if="section || menu.items.length || menu.sections?.length" class="section-title">
        <h3>{{ section?.name ?? 'Unassigned' }}</h3>
        <UButton v-if="section" aria-label="Edit section" icon="i-lucide-pencil" size="sm" variant="ghost" color="neutral" :disabled="busy || !!editing" @click="begin('renameSection')" />
        <small v-if="currency && group.items.length">{{ currency }}</small>
      </div>
      <p v-if="section?.description">{{ section.description }}</p>
      <div v-if="!group.items.length" class="empty">
        <UIcon name="i-lucide-utensils" />
        <strong>{{ emptyTitle }}</strong>
        <p v-if="menu.items.length">Choose Edit offering under ••• to change sections.</p>
        <p v-else-if="automatic">Items in the {{ automatic.name }} category appear here automatically.</p>
        <p v-else>Select an Item from your Kitchen catalogue below.</p>
      </div>
      <KitchenMenuItem
        v-for="(row, position) in group.items" :key="row.id"
        v-model="prices[row.id]"
        :row="row" :item="catalogue.get(row.item_id)" :section-id="active"
        :removable="!automatic || repeated.has(row.item_id)"
        :first="position === 0" :last="position === group.items.length - 1"
        :currency="currency" :busy="busy || !!editing" :save="save"
        @edit="editor = { id: row.id, create: $event }"
      />
      <KitchenMenuOffering
        v-if="editor && selected"
        :row="selected" :item-name="catalogue.get(selected.item_id)?.name"
        :create="editor.create" :sections="menu.sections ?? []" :active="active" :error="error"
        :currency="currency" :busy="busy" :save="save"
        @close="editor = undefined" @saved="showOffering"
      />
      <div v-if="!automatic" class="actions">
        <KitchenMenuItemPicker :catalogue="catalogue" :items="menu.items" :busy="busy || !!editing" :save="save" @added="active = null" />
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
import type { Menu, MenuCommand } from '../shared/menu.model'
import { defaultMenus } from '../shared/defaults'
import { menuGroups } from '../shared/sections'
import type { PriceDraft } from './Item.vue'

const props = defineProps<{
  menu: Menu & { id: string }
  catalogue: Map<string, KitchenItem>
  currency?: string
  error: string
  busy: boolean
  save: (command: MenuCommand) => Promise<boolean>
}>()
const prices = defineModel<Record<string, PriceDraft | undefined>>('prices', { required: true })
const active = defineModel<string | null>('active', { required: true })
const editing = defineModel<'createSection' | 'renameSection'>('editing')
const description = defineModel<string>('sectionDescription', { required: true })
const editor = ref<{ id: string; create: boolean }>()
const selected = computed(() => props.menu.items.find(row => row.id === editor.value?.id))
const repeated = computed(() => {
  const seen = new Set<string>()
  const duplicates = new Set<string>()
  for (const row of props.menu.items) {
    if (seen.has(row.item_id)) duplicates.add(row.item_id)
    seen.add(row.item_id)
  }
  return duplicates
})
const name = defineModel<string>('sectionName', { required: true })
const automatic = defaultMenus.find(row => row.id === props.menu.id)
const groups = computed(() => menuGroups(props.menu))
const index = computed(() => Math.max(0, groups.value.findIndex(g => (g.section?.id ?? null) === active.value)))
const group = computed(() => groups.value[index.value]!)
const section = computed(() => group.value.section)
const emptyTitle = computed(() => section.value ? 'No Items in this section' : props.menu.items.length ? 'All Items assigned' : 'No Items yet')
const destinations = computed(() => groups.value.map(({ section, items }) => {
  const name = section?.name ?? 'Unassigned'
  const dirty = items.some(item => prices.value[item.id])
  return {
    value: section?.id ?? null, name, count: items.length, dirty,
    label: name + ' · ' + items.length + (dirty ? ' · Unsaved' : ''),
  }
}))

function showOffering(targets: string[]) {
  editor.value = undefined
  if (!active.value || !targets.includes(active.value)) active.value = targets[0] ?? null
}

function select(position: number) {
  active.value = groups.value[position]?.section?.id ?? null
}

function begin(action: 'createSection' | 'renameSection') {
  name.value = action === 'renameSection' ? section.value!.name : ''
  description.value = action === 'renameSection' ? section.value?.description ?? '' : ''
  editing.value = action
}

function finish() {
  editing.value = undefined
  name.value = ''
  description.value = ''
}

async function submit() {
  if (!editing.value || !name.value.trim()) return
  if (editing.value === 'createSection') {
    if (await props.save({ action: 'createSection', name: name.value, description: description.value })) {
      active.value = props.menu.sections!.at(-1)!.id
      finish()
    }
  } else if (section.value && await props.save({ action: 'renameSection', sectionId: section.value.id, name: name.value, description: description.value })) {
    finish()
  }
}

async function remove() {
  if (section.value && await props.save({ action: 'removeSection', sectionId: section.value.id })) {
    active.value = null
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
