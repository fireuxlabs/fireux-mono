<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Detail.vue -->
<template>
  <div class="workspace-page">
    <UBreadcrumb :items="[{ label: 'Menus', to: backTo }, { label: menu?.name ?? 'Menu' }]" />
    <UAlert v-if="kitchenError" color="error" title="Could not open this Kitchen.">
      <template #actions><UButton label="Try again" @click="reload()" /></template>
    </UAlert>
    <UAlert v-else-if="error || catalogueError" color="error" :title="error ? 'Could not load this Menu.' : 'Could not load Items.'">
      <template #actions><UButton label="Try again" @click="error ? refresh() : refreshItems()" /></template>
    </UAlert>
    <div v-else-if="menu && catalogue && kitchen?.identity" :key="scopeKey" class="workspace-page">
      <header class="workspace-heading">
        <div>
          <h1 class="title">{{ menu.name }}</h1>
          <p v-if="menu.description" class="description">{{ menu.description }}</p>
        </div>
        <div class="workspace-actions">
          <UModal title="Edit Menu" :dismissible="false" :close="false">
            <UButton label="Edit Menu" color="neutral" variant="outline" :disabled="saving" />
            <template #body="{ close }">
              <KitchenMenuForm :value="menu" :submit="edit" @close="close" />
            </template>
          </UModal>
          <UModal title="Preview" fullscreen>
            <UButton label="Preview" color="neutral" variant="outline" :disabled="!preview || saving" />
            <template #body><KitchenMenuCustomer v-if="preview" :menu="preview" /></template>
          </UModal>
          <KitchenMenuAppearance :name="menu.name" :theme="menu.theme" :busy="saving" :save="save" />
          <KitchenMenuSettings />
          <KitchenMenuPublishing :url="publicLink(kitchen.id, menu.id)" :menu="menu" :busy="saving" :blocked="!preview" :save="save" />
        </div>
      </header>
      <KitchenCurrency v-if="!kitchen.identity.currency" orientation="vertical" />
      <UModal title="Add Item" :close="false" :dismissible="false">
        <UButton label="Add Item" icon="i-lucide-plus" color="neutral" class="justify-self-start" :disabled="saving" />
        <template #body="{ close }">
          <KitchenMenuItemPicker :menu="menu" :catalogue="catalogue" :create="createItem" :save="save" @close="close" />
        </template>
      </UModal>
      <KitchenMenuSections :menu="menu" :catalogue="byId" :currency="kitchen.identity.currency"
        :initial-menu-item-id="initialMenuItemId" :save="save" :busy="saving" />
    </div>
    <UProgress v-else-if="status === 'pending' || catalogueStatus === 'pending'" aria-label="Loading Menu" />
  </div>
</template>

<script setup lang="ts">
import type { KitchenItemFields } from '../../Item/shared/item.model'
import type { MenuCommand } from '../shared/menu.command'
import { customerRows } from '../shared/sections'

const props = defineProps<{
  menuId: string
  backTo: string
  initialMenuItemId?: string
  publicLink: (kitchenId: string, menuId: string) => string
}>()
const { kitchen, error: kitchenError, refresh: reload, menus, items } = useKitchenWorkspace()
const { data: menu, status, error, refresh, scopeKey, saving, update } = menus.detail(() => props.menuId)
const { data: catalogue, status: catalogueStatus, error: catalogueError, refresh: refreshItems, create } = items.collection()
const byId = computed(() => new Map(catalogue.value?.map(item => [item.id, item])))
const preview = computed(() => {
  if (!menu.value || !kitchen.value?.identity || !kitchen.value.name) return
  const { name, description, theme } = menu.value
  const { currency } = kitchen.value.identity
  const rows = customerRows(menu.value, id => byId.value.get(id), currency)
  if (rows) return { name, description, theme, kitchen: kitchen.value.name, currency, items: rows }
})

const toast = useToast()
let controller = new AbortController()
onScopeDispose(() => controller.abort())
watch(scopeKey, () => {
  controller.abort()
  controller = new AbortController()
}, { flush: 'sync' })

async function createItem(fields: KitchenItemFields, signal: AbortSignal) {
  const scope = controller.signal
  const item = await create(fields, signal, props.menuId)
  if (item && !scope.aborted) await Promise.all([refreshItems(), refresh()])
}

function edit({ name, description }: { name: string; description: string }) {
  return save({
    action: 'edit',
    ...(name !== menu.value?.name && { name }),
    ...(description !== menu.value?.description && { description }),
  })
}

async function save(command: MenuCommand) {
  const { signal } = controller
  try {
    await update(command, signal)
    return !signal.aborted
  } catch (cause) {
    if (signal.aborted) return false
    const { statusCode, data } = cause as { statusCode?: number; data?: { statusMessage?: string } }
    const statusMessage = data?.statusMessage
    const title = (statusCode === 400 || statusCode === 409) && statusMessage
      ? statusMessage : 'Could not save the Menu. Please try again.'
    toast.add({ title, color: 'error' })
    return false
  }
}
</script>
