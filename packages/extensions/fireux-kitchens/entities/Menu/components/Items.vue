<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Items.vue -->
<template>
  <div class="workspace-form">
    <nav class="workspace-actions" aria-label="Menu sections">
      <USelect v-if="groups.length > 1" v-model="active" aria-label="Jump to section" :items="destinations" :disabled="busy || !!sectionDraft" size="xl" />
      <UButton label="Add section" icon="i-lucide-plus" size="xl" variant="outline" color="neutral" :disabled="busy || !!sectionDraft" @click="sectionDraft = { action: 'createSection', name: '' }" />
    </nav>
    <div>
      <form v-if="sectionDraft" class="workspace-form" @submit.prevent="submit" @keydown.esc="!busy && (sectionDraft = undefined)">
        <UFormField :label="sectionDraft.action === 'createSection' ? 'New section' : 'Section name'">
          <UInput v-model="sectionDraft.name" class="field" size="xl" aria-label="Section name" required maxlength="80" :disabled="busy" autofocus />
        </UFormField>
        <UFormField label="Description" hint="Optional">
          <UTextarea v-model="sectionDraft.description" class="field" size="xl" aria-label="Section description" maxlength="500" autoresize :disabled="busy" />
        </UFormField>
        <div class="workspace-actions">
          <UButton size="xl" type="submit" :label="sectionDraft.action === 'createSection' ? 'Create section' : 'Save section'" color="neutral" :disabled="busy || !sectionDraft.name.trim()" />
          <UButton size="xl" label="Cancel" variant="ghost" color="neutral" :disabled="busy" @click="sectionDraft = undefined" />
        </div>
        <template v-if="sectionDraft.action === 'renameSection' && section">
          <div class="workspace-actions">
            <UFieldGroup>
              <UButton icon="i-lucide-arrow-up" aria-label="Move section up" color="neutral" variant="outline" :disabled="busy || !index"
                @click="save({ action: 'moveSection', sectionId: section.id, direction: 'up' })" />
              <UButton icon="i-lucide-arrow-down" aria-label="Move section down" color="neutral" variant="outline" :disabled="busy || index === groups.length - 2"
                @click="save({ action: 'moveSection', sectionId: section.id, direction: 'down' })" />
            </UFieldGroup>
            <UButton label="Remove section" color="error" variant="ghost" :disabled="busy" @click="remove" />
          </div>
          <p>Prices stay intact. Only MenuItems with no other section move to Unassigned.</p>
        </template>
      </form>

      <div v-if="section || menu.items.length || menu.sections?.length" class="workspace-actions">
        <h2>{{ section?.name ?? 'Unassigned' }}</h2>
        <UButton
          v-if="section" aria-label="Edit section" icon="i-lucide-pencil" size="sm" variant="ghost"
          color="neutral" :disabled="busy || !!sectionDraft"
          @click="sectionDraft = { action: 'renameSection', sectionId: section.id, name: section.name, description: section.description }"
        />
        <small v-if="currency && group.items.length">{{ currency }}</small>
      </div>
      <p v-if="section?.description">{{ section.description }}</p>
      <KitchenCurrency v-if="!currency && group.items.length" orientation="vertical" />
      <KitchenMenuItem
        v-for="(row, position) in group.items" :key="row.id"
        v-model="prices[row.id]"
        :row="row" :item="catalogue.get(row.item_id)" :section-id="active"
        :first="position === 0" :last="position === group.items.length - 1"
        :currency="currency" :busy="busy || !!sectionDraft" :save="save"
        @edit="editor = { id: row.id, create: $event }"
      />
      <UEmpty v-if="!group.items.length" :title="section ? 'No Items in this section' : menu.items.length ? 'All Items assigned' : 'No Items yet'" />
      <UButton
        v-if="section && groups.at(-1)?.items.length" label="Show unassigned Items"
        variant="link" color="neutral" :disabled="busy || !!sectionDraft" @click="active = null"
      />
      <div class="workspace-actions">
        <UModal
          v-if="createItem"
          title="Create Item"
          :description="menu.published
            ? 'This Item will appear on your published Menu immediately.'
            : 'This Item will appear on this Menu and in your Item catalogue.'"
        >
          <UButton :label="menu.items.length ? 'New Item' : 'Create first Item'" icon="i-lucide-plus" size="xl" color="neutral" :disabled="busy || !!sectionDraft" />
          <template #body>
            <KitchenItemForm label="Create Item" :submit="createItem" />
          </template>
        </UModal>
        <KitchenMenuItemPicker v-if="catalogue.size" :catalogue="catalogue" :items="menu.items" :busy="busy || !!sectionDraft" :save="save" @added="active = null" />
        <UButton to="/workspace/items" label="Item catalogue" color="neutral" variant="link" trailing-icon="i-lucide-arrow-up-right" />
      </div>
      <KitchenMenuItemForm
        v-if="editor && selected"
        :row="selected" :item-name="catalogue.get(selected.item_id)?.name"
        :create="editor.create" :sections="menu.sections ?? []" :active="active" :error="error"
        :currency="currency" :busy="busy" :save="save"
        @close="editor = undefined" @saved="showMenuItem"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { KitchenItem, KitchenItemFields } from '../../Kitchen/records/Item/shared/item.model'
import type { MenuCommand } from '../shared/menu.command'
import type { Menu } from '../shared/menu.model'
import { menuGroups } from '../shared/sections'
import type { PriceDraft } from './Item.vue'

const props = defineProps<{
  menu: Menu & { id: string }
  catalogue: Map<string, KitchenItem>
  createItem?: (fields: KitchenItemFields, signal: AbortSignal) => Promise<void>
  currency?: string
  error: string
  busy: boolean
  save: (command: MenuCommand) => Promise<boolean>
}>()
const prices = defineModel<Record<string, PriceDraft | undefined>>('prices', { required: true })
export type SectionDraft = Extract<MenuCommand, { action: 'createSection' | 'renameSection' }>
const sectionDraft = defineModel<SectionDraft>('sectionDraft')
const menuItemId = useRoute().query.menuItemId
const target = props.menu.items.find(row => row.id === menuItemId)
const active = ref(target
  ? props.menu.sections?.find(section => section.menuItemIds.includes(target.id))?.id ?? null
  : props.menu.sections?.[0]?.id ?? null)
onMounted(() => {
  if (target) document.getElementById('item-' + target.id)?.focus()
})
const editor = ref<{ id: string; create: boolean }>()
const selected = computed(() => props.menu.items.find(row => row.id === editor.value?.id))
const groups = computed(() => menuGroups(props.menu))
const index = computed(() => Math.max(0, groups.value.findIndex(g => (g.section?.id ?? null) === active.value)))
const group = computed(() => groups.value[index.value]!)
const section = computed(() => group.value.section)
const destinations = computed(() => groups.value.map(({ section, items }) => ({
  value: section?.id ?? null,
  label: (section?.name ?? 'Unassigned') + (items.some(item => prices.value[item.id]) ? ' · Unsaved' : ''),
})))

function showMenuItem(targets: string[]) {
  editor.value = undefined
  if (!active.value || !targets.includes(active.value)) active.value = targets[0] ?? null
}

async function submit() {
  const draft = sectionDraft.value
  if (!draft?.name.trim() || !(await props.save(draft))) return
  if (draft.action === 'createSection') active.value = props.menu.sections?.at(-1)?.id ?? null
  sectionDraft.value = undefined
}

async function remove() {
  if (section.value && await props.save({ action: 'removeSection', sectionId: section.value.id })) {
    active.value = null
    sectionDraft.value = undefined
  }
}
</script>

<style scoped>
h2 { font-size: 1.5rem; font-weight: 600; letter-spacing: -.035em; overflow-wrap: anywhere; }
small { margin-left: auto; white-space: nowrap; }
p, small { color: var(--ui-text-toned); font-size: .875rem; }
</style>
