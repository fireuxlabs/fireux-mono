<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Studio.vue -->
<template>
  <div class="studio" :class="{ expanded }">
    <header>
      <div class="facts">
        <span>{{ kitchen?.name }}</span>
        <span>{{ menu.items.length }} {{ menu.items.length === 1 ? 'Item' : 'Items' }}</span>
        <span :class="{ live: menu.public_menu_enabled }">{{ menu.public_menu_enabled ? 'Published · saved changes are live' : 'Private draft' }}</span>
      </div>
      <h2>{{ menu.name }}</h2>
      <p v-if="menu.description">{{ menu.description }}</p>
    </header>

    <div class="toolbar">
      <UButton
        :label="expanded ? 'Edit Menu' : 'Preview'" :icon="expanded ? 'i-lucide-arrow-left' : 'i-lucide-eye'"
        variant="outline" color="neutral" @click="expanded = !expanded"
      />
      <UButton
        v-if="!expanded" aria-label="Edit Menu details" title="Edit Menu details" icon="i-lucide-pencil"
        color="neutral" variant="outline" :aria-expanded="details" @click="details = !details"
      />
      <KitchenMenuAppearance v-model="appearance" :menu="menu" :busy="saving" :save="save" />
      <KitchenMenuPublishing
        :menu-id="menu.id" :name="menu.name" :published="menu.public_menu_enabled"
        :count="menu.items.length" :busy="saving" :dirty="dirty" :blocked="!preview"
        :change="(action, signal) => update({ action }, signal)"
      />
    </div>

    <div class="workspace">
      <div v-show="!expanded" class="editor">
        <KitchenMenuForm
          v-if="details" v-model:name="name" v-model:description="description"
          :menu="menu" :busy="saving" :save="save" @close="details = false"
        />
        <KitchenMenuItems
          v-model:prices="prices" v-model:active="active"
          v-model:editing="editing" v-model:section-name="sectionName"
          :menu="menu" :catalogue="byId" :currency="kitchen?.currency"
          :busy="saving" :save="save"
        />
      </div>
      <aside aria-label="Customer preview">
        <div class="preview-title">
          <span>{{ expanded ? 'Full customer preview' : 'Section preview' }}</span>
          <span v-if="dirty">Unsaved · preview only</span>
          <span v-else-if="saving">Saving…</span>
          <span v-else-if="preview">{{ preview.items.length }} {{ preview.items.length === 1 ? 'Item' : 'Items' }}</span>
        </div>
        <div ref="paper" class="page" tabindex="0" aria-label="Menu preview">
          <p v-if="preview && !preview.items.length && menu.items.length" class="no-section">This group has no Items. Empty headings stay off the customer Menu.</p>
          <KitchenMenuCustomer v-else-if="preview" :menu-id="menu.id" :menu="preview" />
        </div>
      </aside>
    </div>
    <div class="feedback" role="status">
      <UAlert v-if="error" :title="error" color="error" close @update:open="error = ''" />
      <UAlert v-else-if="!preview" color="warning" title="Check for missing Items or Kitchen currency before publishing." />
      <span v-if="saving">Saving…</span>
      <div v-else-if="dirty" class="drafts">
        <span>Unsaved changes</span>
        <UButton color="neutral" variant="outline" label="Discard changes" @click="discard" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { isItemPrice } from 'fireux-core/item'
import type { KitchenItem } from '../../Kitchen/records/Item/shared/item.model'
import type { Menu, MenuChanges } from '../shared/menu.model'
import type { MenuTheme } from '../shared/theme'
import { customerRows } from '../shared/sections'
import type { PriceDraft } from './Item.vue'

const props = defineProps<{
  menu: Menu & { id: string }
  catalogue: KitchenItem[]
  saving: boolean
  update: (changes: MenuChanges, signal: AbortSignal) => Promise<void>
}>()
const { kitchenDetail: { data: kitchen } } = useKitchenWorkspace()
const appearance = ref<MenuTheme>()
const byId = computed(() => new Map(props.catalogue.map(item => [item.id, item])))
const expanded = ref(false)
const details = ref(false)
const name = ref(props.menu.name)
const description = ref(props.menu.description)
const active = ref(props.menu.sections?.[0]?.id ?? '')
const editing = ref<'createSection' | 'renameSection'>()
const sectionName = ref('')
const prices = ref<Record<string, PriceDraft | undefined>>(Object.create(null))
const dirty = computed(() => !!appearance.value || name.value !== props.menu.name || description.value !== props.menu.description ||
  (editing.value === 'createSection' && !!sectionName.value.trim()) ||
  (editing.value === 'renameSection' && sectionName.value !== props.menu.sections?.find(s => s.id === active.value)?.name) ||
  Object.values(prices.value).some(Boolean))
onBeforeRouteLeave(() => !dirty.value || window.confirm('Discard your unsaved Menu changes and leave Studio?'))

const paper = useTemplateRef('paper')
watch([active, expanded], () => paper.value?.scrollTo(0, 0))

const preview = computed(() => {
  if (!kitchen.value) return
  const { currency } = kitchen.value
  const menu = props.menu
  const items = menu.items.map(row => {
    const item = byId.value.get(row.item_id)
    const draft = prices.value[row.item_id]
    const price = draft?.price === null ? undefined : isItemPrice(draft?.price) ? draft.price : row.price
    return { name: item?.name ?? '', description: item?.description ?? '', price }
  })
  if (items.some(item => !item.name.trim() || (item.price !== undefined && !currency))) return
  const sections = menu.sections?.map(section => editing.value === 'renameSection' && section.id === active.value
    ? { ...section, name: sectionName.value.trim() || section.name }
    : section)
  return {
    theme: appearance.value ?? menu.theme,
    name: name.value.trim() || menu.name,
    description: description.value.trim(),
    kitchen: kitchen.value.name,
    currency,
    items: customerRows({ ...menu, sections }, items, expanded.value ? undefined : active.value),
  }
})

const error = ref('')
const toast = useToast()
const request = new AbortController()
onScopeDispose(() => request.abort())

function discard() {
  name.value = props.menu.name
  description.value = props.menu.description
  details.value = false
  editing.value = undefined
  sectionName.value = ''
  prices.value = Object.create(null)
  appearance.value = undefined
  error.value = ''
}

watch(() => props.menu.items, (items) => {
  const ids = new Set(items.map(row => row.item_id))
  const missing = Object.keys(prices.value).filter(id => prices.value[id] && !ids.has(id))
  if (!missing.length) return
  for (const id of missing) delete prices.value[id]
  toast.add({ title: 'Unsaved prices cleared for Items no longer on this Menu.', color: 'warning' })
})

async function save(changes: MenuChanges) {
  if (props.saving) return false
  error.value = ''
  try {
    await props.update(changes, request.signal)
    if (request.signal.aborted) return false
    toast.add({ id: 'menu-saved', title: 'Changes saved', duration: 1800 })
    return true
  } catch (cause) {
    if (!request.signal.aborted) {
      const response = cause as { statusCode?: number; statusMessage?: string }
      if (changes.action === 'price' && response.statusCode === 404) {
        delete prices.value[changes.itemId]
        error.value = 'This Item is no longer available. Its price draft was cleared. Reload to see the current Menu.'
        return false
      }
      error.value = ([400, 409].includes(response.statusCode ?? 0) && response.statusMessage)
        || 'Could not save the Menu. Please try again.'
    }
    return false
  }
}
</script>

<style scoped>
.studio {
  display: grid;
  align-items: center;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 1.6rem 1rem;
  color: var(--ui-text-highlighted);
}
.facts, .toolbar, .preview-title, .drafts {
  display: flex;
  align-items: center;
  gap: .55rem;
}
.facts, .preview-title { color: var(--ui-text-toned); font-size: .83rem; }
.facts { flex-wrap: wrap; gap: .2rem .65rem; }
.facts span + span::before { content: '·'; margin-right: .65rem; }
.live { color: var(--ui-success); }
h2 {
  margin: .32rem 0;
  font-size: clamp(2rem, 4.25cqi, 3.5rem);
  line-height: 1.08;
  font-weight: 650;
  letter-spacing: -.055em;
  overflow-wrap: anywhere;
}
header p { color: var(--ui-text-toned); overflow-wrap: anywhere; }
.workspace {
  grid-column: 1/-1;
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  gap: clamp(1.5rem, 3.5cqi, 3.25rem);
  align-items: start;
  border-top: 1px solid var(--ui-border);
  padding-top: 1rem;
}
aside { position: sticky; top: 0; min-width: 0; }
.preview-title { justify-content: space-between; margin: .7rem 0 1rem; }
.page { border-radius: calc(2 * var(--ui-radius)); overflow: auto; max-height: calc(100dvh - 10rem); }
.no-section { padding: 2rem; background: var(--ui-bg-muted); color: var(--ui-text-toned); }
.expanded .workspace { display: block; }
.expanded .toolbar { position: sticky; top: 0; z-index: 2; background: var(--ui-bg); padding-block: .85rem; }
.expanded aside { max-width: 46rem; margin: auto; }
.expanded .page { max-height: none; }
.feedback { grid-column: 1/-1; position: sticky; bottom: 0; z-index: 1; }
.drafts {
  background: var(--ui-bg);
  justify-content: space-between;
  border-top: 1px solid var(--ui-border);
  padding-block: .55rem;
  font-size: .875rem;
  font-weight: 550;
}
.feedback:empty { display: none; }
.feedback > span { display: inline-block; padding: .65rem; background: var(--ui-bg-elevated); font-size: .85rem; border-radius: var(--ui-radius); }
@container studio (max-width: 52rem) {
  .studio { display: block; }
  .toolbar { position: sticky; top: 0; background: var(--ui-bg); z-index: 2; padding: .9rem 0; }
  .toolbar > :last-child { margin-left: auto; min-height: 2.65rem; }
  .workspace { display: block; padding-top: .5rem; }
  .studio:not(.expanded) aside { display: none; }
  .editor { max-width: 40rem; margin: auto; }
  .page { max-height: none; }
  .toolbar button { min-height: 2.65rem; }
}
@container studio (max-width: 28rem) {
  .toolbar { gap: .35rem; }
  .toolbar button { min-width: 2.55rem; justify-content: center; }
}
</style>
