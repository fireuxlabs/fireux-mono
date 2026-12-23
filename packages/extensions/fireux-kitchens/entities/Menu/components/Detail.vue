<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Detail.vue -->
<template>
  <div class="workspace-page">
    <UBreadcrumb :items="[{ label: 'Menus', to: '/workspace/menus', icon: 'i-lucide-arrow-left' }, { label: menu?.name ?? 'Menu' }]" />
    <UAlert v-if="kitchenError" color="error" title="Could not open this Kitchen." />
    <UAlert v-else-if="lookup && (lookup.error.value || (lookup.data.value && !resolvedId))" color="error" title="Could not find this Menu.">
      <template #actions><UButton label="Back to Menus" color="neutral" to="/workspace/menus" /></template>
    </UAlert>
    <UAlert v-else-if="error || catalogueError" color="error" :title="error ? 'Could not load this Menu.' : 'Could not load the Item catalogue.'">
      <template #actions>
        <UButton label="Try again" color="neutral" @click="error ? refresh() : refreshItems()" />
      </template>
    </UAlert>
    <template v-else-if="menu && catalogue && kitchen?.identity">
      <header class="workspace-heading">
        <div>
          <h1 class="title">{{ menu.name }}</h1>
          <p v-if="menu.description" class="description">{{ menu.description }}</p>
        </div>
        <div class="workspace-actions">
          <UButton v-if="!previewing && !details" label="Edit Menu" icon="i-lucide-pencil" color="neutral" variant="outline" size="xl" @click="details = true" />
          <UButton :label="previewing ? 'Back to Menu' : 'Preview'" :icon="previewing ? 'i-lucide-arrow-left' : 'i-lucide-eye'"
            color="neutral" variant="outline" size="xl" :disabled="!preview && !previewing" @click="previewing = !previewing" />
          <KitchenMenuAppearance v-model="appearance" :menu="menu" :busy="saving" :save="save" />
          <KitchenMenuPublishing :kitchen-id="kitchen.id" :menu="menu" :busy="saving" :dirty="dirty" :blocked="!preview" :save="save" />
        </div>
      </header>
      <UAlert v-if="failure" :title="failure" color="error" close @update:open="failure = ''" />
      <div v-if="dirty" class="workspace-actions" role="status">
        Unsaved changes
        <UButton label="Discard changes" color="neutral" variant="outline" :disabled="saving" @click="discard" />
      </div>
      <KitchenMenuCustomer v-if="previewing && preview" :menu="preview" />
      <KitchenMenuForm
        v-if="details" v-show="!previewing" v-model:name="name" v-model:description="description"
        :menu="menu" :changes="identity" :busy="saving" :save="save" @close="details = false"
      />
      <KitchenMenuItems
        :key="scopeKey"
        v-show="!previewing" v-model:prices="prices" v-model:section-draft="sectionDraft"
        :menu="menu" :catalogue="byId" :currency="kitchen.identity.currency" :error="failure"
        :busy="saving" :save="save" :create-item="dirty ? undefined : createItem"
      />
    </template>
    <UProgress v-else-if="lookup?.status.value === 'pending' || status === 'pending' || catalogueStatus === 'pending'" aria-label="Loading Menu" />
  </div>
</template>

<script setup lang="ts">
import { resolveStudioId, studioKey } from '../shared/link'
import { isPrice } from '../../Kitchen/shared/price'
import type { KitchenItemFields } from '../../Kitchen/records/Item/shared/item.model'
import type { MenuCommand } from '../shared/menu.command'
import { customerRows, type CustomerMenu } from '../shared/sections'
import type { MenuTheme } from '../shared/theme'
import type { PriceDraft } from './Item.vue'
import type { SectionDraft } from './Items.vue'

const props = defineProps<{ menuId?: string }>()
const { kitchen, error: kitchenError, menus, items } = useKitchenWorkspace()
const lookup = studioKey(props.menuId ?? '') ? menus.collection() : undefined
const resolvedId = computed(() => lookup
  ? resolveStudioId(props.menuId!, lookup.data.value ?? [])
  : props.menuId)
if (lookup?.data.value && !resolvedId.value) void lookup.refresh()
const { data: menu, status, error, refresh, scopeKey, saving, update } = menus.detail(resolvedId)
const { data: catalogue, status: catalogueStatus, error: catalogueError, refresh: refreshItems, create } = items.collection()
const byId = computed(() => new Map(catalogue.value?.map(item => [item.id, item])))
const toast = useToast()
const failure = ref('')
const previewing = ref(false)
const details = ref(false)
const name = ref<string>()
const description = ref<string>()
const appearance = ref<MenuTheme>()
const sectionDraft = ref<SectionDraft>()
const prices = ref<Record<string, PriceDraft | undefined>>(Object.create(null))
const identity = computed(() => ({
  ...(name.value !== undefined && name.value.trim() !== menu.value?.name.trim() && { name: name.value.trim() }),
  ...(description.value !== undefined && description.value.trim() !== menu.value?.description.trim() && { description: description.value.trim() }),
}))
const sectionChanged = computed(() => {
  const draft = sectionDraft.value
  if (!draft) return false
  const original = draft.action === 'renameSection' ? menu.value?.sections?.find(s => s.id === draft.sectionId) : undefined
  return draft.name !== (original?.name ?? '') || (draft.description ?? '') !== (original?.description ?? '')
})
const dirty = computed(() => !!appearance.value || sectionChanged.value ||
  Object.keys(identity.value).length > 0 || Object.values(prices.value).some(Boolean))

const preview = computed<CustomerMenu | undefined>(() => {
  if (!menu.value || !kitchen.value?.identity || !kitchen.value.name) return
  const { currency } = kitchen.value.identity
  const menuItems = menu.value.items.map(row => {
    const price = prices.value[row.id]?.price
    return { ...row, price: price === null ? undefined : isPrice(price) ? price : row.price }
  })
  const draft = sectionDraft.value
  const sections = menu.value.sections?.map(section => draft?.action === 'renameSection' && draft.sectionId === section.id
    ? { ...section, name: draft.name.trim() || section.name, description: draft.description?.trim() }
    : section)
  const rows = customerRows({ ...menu.value, items: menuItems, sections }, id => byId.value.get(id), currency)
  if (!rows) return
  return {
    theme: appearance.value ?? menu.value.theme,
    name: identity.value.name || menu.value.name,
    description: identity.value.description ?? menu.value.description,
    kitchen: kitchen.value.name,
    currency,
    items: rows,
  }
})

function discard() {
  name.value = undefined
  description.value = undefined
  appearance.value = undefined
  sectionDraft.value = undefined
  details.value = false
  prices.value = Object.create(null)
  failure.value = ''
}

let request = new AbortController()
onScopeDispose(() => request.abort())
onBeforeRouteLeave(() => !dirty.value || window.confirm('Discard unsaved Menu changes?'))
watch(scopeKey, () => {
  request.abort()
  request = new AbortController()
  previewing.value = false
  discard()
})
watch(() => menu.value?.items, (rows) => {
  if (!rows) return
  const ids = new Set(rows.filter(row => !row.options).map(row => row.id))
  const missing = Object.keys(prices.value).filter(id => prices.value[id] && !ids.has(id))
  if (!missing.length) return
  for (const id of missing) delete prices.value[id]
  toast.add({ title: 'Unsaved prices cleared for removed MenuItems or those now priced by option.', color: 'warning' })
})

async function createItem(fields: KitchenItemFields, signal: AbortSignal) {
  const id = menu.value?.id
  if (!id) throw new Error('Menu unavailable.')
  const item = await create(fields, signal, id)
  if (item && !signal.aborted && menu.value?.id === id) await Promise.all([refreshItems(), refresh()])
}

async function save(command: MenuCommand) {
  const { signal } = request
  failure.value = ''
  try {
    await update(command, signal)
    if (signal.aborted) return false
    const title = command.action === 'publish' ? 'Menu published' : command.action === 'withdraw' ? 'Menu withdrawn' : 'Changes saved'
    toast.add({ id: 'menu-saved', title, duration: 1800 })
    return true
  } catch (cause) {
    if (signal.aborted) return false
    const { statusCode, statusMessage } = cause as { statusCode?: number; statusMessage?: string }
    failure.value = (statusCode === 400 || statusCode === 409) && statusMessage
      ? statusMessage : 'Could not save the Menu. Please try again.'
    return false
  }
}
</script>
