<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Studio.vue -->
<template>
  <div class="studio" :class="{ expanded }">
    <header class="workspace-heading">
      <div>
        <span class="workspace-label">{{ kitchen?.name }}</span>
        <h1 class="title">{{ menu.name }}</h1>
        <p>
          <template v-if="menu.description">{{ menu.description }} · </template>
          {{ menu.items.length }} {{ menu.items.length === 1 ? 'offering' : 'offerings' }}
          <span v-if="menu.public_menu_enabled" class="live"> · Saved changes are live</span>
        </p>
      </div>
    </header>

    <div class="workspace-actions toolbar">
      <UButton
        class="preview-toggle" size="xl" :aria-label="expanded ? 'Edit Menu' : 'Preview'" :icon="expanded ? 'i-lucide-arrow-left' : 'i-lucide-eye'"
        variant="outline" color="neutral" @click="expanded = !expanded"
      >
        <span class="preview-caption">{{ expanded ? 'Edit Menu' : 'Preview' }}</span>
      </UButton>
      <UButton
        v-if="!expanded" size="xl" aria-label="Edit Menu details" title="Edit Menu details" icon="i-lucide-pencil"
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
          :menu="menu" :changes="identity" :busy="saving" :save="save" @close="details = false"
        />
        <KitchenMenuItems
          v-model:prices="prices" v-model:active="active"
          v-model:editing="editing" v-model:section-name="sectionName" v-model:section-description="sectionDescription"
          :menu="menu" :catalogue="byId" :currency="kitchen?.currency" :error="error"
          :busy="saving" :save="save"
        />
      </div>
      <aside aria-label="Customer preview">
        <div class="preview-title">
          <span>{{ expanded ? 'Full customer preview' : 'Section preview' }}</span>
          <span v-if="dirty">Unsaved · preview only</span>
          <span v-else-if="saving">Saving…</span>
          <span v-else-if="preview">{{ preview.items.length }} {{ preview.items.length === 1 ? 'line' : 'lines' }}</span>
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
import type { Menu, MenuCommand } from '../shared/menu.model'
import type { MenuTheme } from '../shared/theme'
import { customerRows } from '../shared/sections'
import type { PriceDraft } from './Item.vue'

const props = defineProps<{
  menu: Menu & { id: string }
  catalogue: KitchenItem[]
  saving: boolean
  update: (command: MenuCommand, signal: AbortSignal) => Promise<void>
}>()
const { kitchenDetail: { data: kitchen } } = useKitchenWorkspace()
const appearance = ref<MenuTheme>()
const byId = computed(() => new Map(props.catalogue.map(item => [item.id, item])))
const expanded = ref(false)
const details = ref(false)
const name = ref<string>()
const description = ref<string>()
const identity = computed(() => ({
  ...(name.value !== undefined && name.value.trim() !== props.menu.name.trim() && { name: name.value.trim() }),
  ...(description.value !== undefined && description.value.trim() !== props.menu.description.trim() && { description: description.value.trim() }),
}))
const menuItemId = useRoute().query.menuItemId
const offering = props.menu.items.find(row => row.id === menuItemId)
const active = ref(offering
  ? props.menu.sections?.find(section => section.menuItemIds.includes(offering.id))?.id ?? null
  : props.menu.sections?.[0]?.id ?? null)
onMounted(() => {
  if (offering) document.getElementById('item-' + offering.id)?.focus()
})
const editing = ref<'createSection' | 'renameSection'>()
const sectionName = ref('')
const sectionDescription = ref('')
const selectedSection = computed(() => props.menu.sections?.find(section => section.id === active.value))
const prices = ref<Record<string, PriceDraft | undefined>>(Object.create(null))
const dirty = computed(() => !!appearance.value || Object.keys(identity.value).length > 0 ||
  (editing.value === 'createSection' && !!(sectionName.value.trim() || sectionDescription.value.trim())) ||
  (editing.value === 'renameSection' && (sectionName.value !== selectedSection.value?.name ||
    sectionDescription.value !== (selectedSection.value?.description ?? ''))) ||
  Object.values(prices.value).some(Boolean))
onBeforeRouteLeave(() => !dirty.value || window.confirm('Discard your unsaved Menu changes and leave Studio?'))

const paper = useTemplateRef('paper')
watch([active, expanded], () => paper.value?.scrollTo(0, 0))

const preview = computed(() => {
  if (!kitchen.value) return
  const { currency } = kitchen.value
  const menu = props.menu
  const items = menu.items.map(row => {
    const draft = prices.value[row.id]
    const price = draft?.price === null ? undefined : isItemPrice(draft?.price) ? draft.price : row.price
    return { ...row, price }
  })
  const sections = menu.sections?.map(section => editing.value === 'renameSection' && section.id === active.value
    ? { ...section, name: sectionName.value.trim() || section.name, description: sectionDescription.value.trim() }
    : section)
  const rows = customerRows(
    { ...menu, sections, items },
    id => byId.value.get(id),
    currency,
    expanded.value ? undefined : active.value,
  )
  if (!rows) return
  return {
    theme: appearance.value ?? menu.theme,
    name: identity.value.name || menu.name,
    description: identity.value.description ?? menu.description,
    kitchen: kitchen.value.name,
    currency,
    items: rows,
  }
})

const error = ref('')
const toast = useToast()
const request = new AbortController()
onScopeDispose(() => request.abort())

function discard() {
  name.value = undefined
  description.value = undefined
  details.value = false
  editing.value = undefined
  sectionName.value = ''
  sectionDescription.value = ''
  prices.value = Object.create(null)
  appearance.value = undefined
  error.value = ''
}

watch(() => props.menu.items, (items) => {
  const ids = new Set(items.filter(row => !row.options).map(row => row.id))
  const missing = Object.keys(prices.value).filter(id => prices.value[id] && !ids.has(id))
  if (!missing.length) return
  for (const id of missing) delete prices.value[id]
  toast.add({ title: 'Unsaved prices cleared for removed offerings or those now priced by option.', color: 'warning' })
})

async function save(command: MenuCommand) {
  if (props.saving) return false
  error.value = ''
  try {
    await props.update(command, request.signal)
    if (request.signal.aborted) return false
    toast.add({ id: 'menu-saved', title: 'Changes saved', duration: 1800 })
    return true
  } catch (cause) {
    if (!request.signal.aborted) {
      const response = cause as { statusCode?: number; statusMessage?: string }
      if (command.action === 'price' && response.statusCode === 404) {
        error.value = 'Could not save this price. Check the Menu and try again.'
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
  gap: 1.5rem 1rem;
  color: var(--ui-text-highlighted);
}
header p { margin-top: .5rem; color: var(--ui-text-toned); overflow-wrap: anywhere; }
.live { color: var(--ui-success); }
.toolbar { flex-wrap: nowrap; }
.workspace {
  grid-column: 1/-1;
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  align-items: start;
  gap: 2.5cqi;
}
aside { position: sticky; top: 0; }
.preview-title, .drafts {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: .5rem;
}
.preview-title { padding-block: .75rem; color: var(--ui-text-toned); font-size: .85rem; }
.page { border-radius: calc(2 * var(--ui-radius)); overflow: auto; max-height: calc(100dvh - 10rem); }
.no-section { padding: 2rem; background: var(--ui-bg-muted); color: var(--ui-text-toned); }
.expanded .workspace { display: block; }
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
@container (max-width: 65rem) {
  .workspace { grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); }
  .studio { display: block; }
  .toolbar { padding-block: .75rem; background: var(--ui-bg); }
}
@container (max-width: 47.5rem) {
  .toolbar { position: sticky; top: 0; z-index: 2; }
  .toolbar > :last-child { margin-left: auto; }
  .workspace { display: block; }
  .studio:not(.expanded) aside { display: none; }
  .page { max-height: none; }
}
@container (max-width: 32rem) {
  .toolbar { gap: .375rem; }
}
@container (max-width: 22rem) {
  .preview-toggle { width: 2.5rem; justify-content: center; }
  .preview-caption { display: none; }
}
</style>
