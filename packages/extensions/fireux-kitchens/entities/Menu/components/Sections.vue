<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Sections.vue -->
<template>
  <div ref="panel" class="sections" :class="{ split: studio && selected && !drawer }">
    <div class="list">
      <div v-if="studio" class="workspace-heading">
        <USelect v-if="destinations.length > 1" :items="destinations" placeholder="Jump to section"
          color="neutral" size="lg" aria-label="Jump to section" @update:model-value="jump" />
        <UModal v-if="save" title="New section" :dismissible="false" :close="false">
          <UButton label="New section" icon="i-lucide-plus" color="neutral" variant="ghost" :disabled="locked" />
          <template #body="{ close }">
            <KitchenMenuForm :submit="fields => save!({ action: 'createSection', ...fields })" @close="close" />
          </template>
        </UModal>
      </div>
      <section v-for="{ section, items } in groups" :key="section?.id ?? '/unassigned'" tabindex="-1">
        <div class="workspace-actions">
          <h2>{{ section?.name ?? 'Unassigned' }}</h2>
          <template v-if="section && save">
            <UModal title="Edit section" :dismissible="false" :close="false">
              <UButton icon="i-lucide-pencil" :aria-label="'Edit ' + section.name" color="neutral" variant="ghost" :disabled="locked" />
              <template #body="{ close }">
                <KitchenMenuForm :value="section" :submit="fields => save!({ action: 'renameSection', sectionId: section.id, ...fields })" @close="close" />
              </template>
            </UModal>
            <UButton v-for="direction in directions" :key="direction" :icon="'i-lucide-arrow-' + direction"
              :aria-label="'Move ' + section.name + ' ' + direction" color="neutral" variant="ghost"
              :disabled="locked || section === menu.sections?.at(direction === 'up' ? 0 : -1)"
              @click="save({ action: 'moveSection', sectionId: section.id, direction })" />
            <UButton icon="i-lucide-trash-2" :aria-label="'Remove ' + section.name" color="error" variant="ghost"
              :disabled="locked" @click="remove(section)" />
          </template>
        </div>
        <p v-if="section?.description">{{ section.description }}</p>
        <p v-if="!items.length">No offerings in this section.</p>
        <ul>
          <li v-for="(row, index) in items" :key="row.id">
            <KitchenMenuOffering :row="row" :item="catalogue.get(row.item_id)" :currency="menu.currency"
              :selectable="studio" :aria-pressed="studio ? selected?.id === row.id : undefined"
              :disabled="busy" @click="studio && select(row)" />
            <div v-if="save" class="order">
              <UButton v-for="direction in directions" :key="direction" :icon="'i-lucide-chevron-' + direction"
                :aria-label="'Move ' + (row.name || catalogue.get(row.item_id)?.name) + ' ' + direction"
                color="neutral" variant="ghost" :disabled="locked || index === (direction === 'up' ? 0 : items.length - 1)"
                @click="save({ action: 'move', menuItemId: row.id, sectionId: section?.id ?? null, direction })" />
            </div>
          </li>
        </ul>
      </section>
      <UEmpty v-if="!groups.length" title="No offerings yet" />
    </div>
    <template v-if="selected">
      <UDrawer v-if="drawer" open :title="title" :close="!locked" :dismissible="!locked" @update:open="!$event && close()">
        <template #body>
          <KitchenMenuOfferingForm ref="editor" v-bind="editorProps" :row="selected" @close="close" />
        </template>
      </UDrawer>
      <aside v-else>
        <div class="workspace-heading">
          <h2>{{ title }}</h2>
          <UButton icon="i-lucide-x" color="neutral" variant="ghost" aria-label="Close offering" :disabled="locked" @click="close" />
        </div>
        <KitchenMenuOfferingForm ref="editor" v-bind="editorProps" :key="selected.id" :row="selected" @close="close" />
      </aside>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { MenuComposition } from '../shared/menu.command'
import type { MenuDetail, MenuItem, MenuSection } from '../shared/menu.model'
import { menuGroups } from '../shared/sections'

const props = defineProps<{
  menu: MenuDetail
  studio?: boolean
  busy?: boolean
  save?: (command: MenuComposition) => Promise<boolean>
}>()
const directions = ['up', 'down'] as const
const catalogue = computed(() => new Map(props.menu.catalogue.map(item => [item.id, item])))
const groups = computed(() => menuGroups(props.menu).filter(group => group.section || group.items.length))
const destinations = computed(() => groups.value.map(({ section }, index) => ({
  label: section?.name ?? 'Unassigned', value: index,
})))
const panel = useTemplateRef('panel')
const editor = useTemplateRef('editor')
const drawer = ref(false)
const selection = ref<string>()
const selected = computed(() => props.menu.items.find(row => row.id === selection.value))
const title = computed(() => props.save ? 'Edit offering' : 'Offering details')
const dirty = computed((): boolean => !!editor.value?.dirty)
defineExpose({ dirty })
const locked = computed(() => props.busy || dirty.value)
const editorProps = computed(() => ({
  sections: props.menu.sections ?? [], currency: props.menu.currency, save: props.save,
  item: selected.value && catalogue.value.get(selected.value.item_id),
}))

function jump(index: number) {
  const target = panel.value?.querySelectorAll('section')[index]
  target?.focus({ preventScroll: true })
  target?.scrollIntoView({ block: 'start' })
}

function select(row: MenuItem) {
  if (selected.value === row || props.busy) return
  if (locked.value && !window.confirm('Discard unsaved changes to this offering?')) return
  drawer.value = (panel.value?.clientWidth ?? 0) < 760
  selection.value = row.id
}

function close() {
  selection.value = undefined
}

function remove(section: MenuSection) {
  if (window.confirm('Remove “' + section.name + '”? Its items and prices stay on the menu.')) {
    void props.save?.({ action: 'removeSection', sectionId: section.id })
  }
}
</script>

<style scoped>
.sections { display: grid; align-items: start; gap: 1rem; grid-template-columns: minmax(0, 1fr); }
@container (width >= 47.5rem) {
  .split { grid-template-columns: minmax(0, 1fr) minmax(22rem, 42%); }
}
.list, aside {
  min-width: 0;
  overflow-wrap: anywhere;
  padding: clamp(.875rem, 2cqi, 1.5rem);
  border-radius: calc(3 * var(--ui-radius));
  background: var(--ui-bg);
  box-shadow: 0 0 0 1px var(--ui-border), var(--shadow-xs);
}
aside {
  position: sticky;
  top: 1rem;
  max-height: max(24rem, 100dvh - 21rem);
  overflow-y: auto;
  scroll-padding-block-end: 7rem;
}
.workspace-heading:not(:empty) { margin-bottom: 1rem; gap: .5rem; }
section { scroll-margin-top: 1rem; }
section + section { margin-top: 1.75rem; }
h2 { font-size: var(--text-xl); font-weight: 600; }
p { color: var(--ui-text-toned); white-space: pre-line; margin-block: .5rem; }
li { display: flex; align-items: center; gap: .25rem; border-top: 1px solid var(--ui-border); padding-block: .25rem; }
.order { display: grid; }
.order button { min-height: 2rem; }
</style>
