<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Publishing.vue -->
<template>
  <UPageList>
    <UBadge :color="menu.public_menu_enabled ? 'success' : 'neutral'">
      {{
        menu.public_menu_enabled
          ? 'Published · saved changes are live'
          : 'Private draft'
      }}
    </UBadge>

    <UButton
      label="Preview saved Menu"
      icon="i-lucide-eye"
      variant="soft"
      block
      :disabled="!preview"
      @click="open = true"
    />
    <template v-if="menu.public_menu_enabled">
      <UButton
        :to="url"
        target="_blank"
        label="Open public Menu"
        trailing-icon="i-lucide-arrow-up-right"
        block
      />
      <UButton
        label="Copy link"
        icon="i-lucide-link"
        variant="outline"
        block
        @click="copy"
      />
      <UButton
        label="Withdraw Menu"
        color="error"
        variant="ghost"
        block
        :disabled="busy"
        @click="publish(false)"
      />
    </template>
    <UButton
      v-else-if="user?.isAnonymous"
      to="/account"
      label="Sign in to publish"
      block
    />
    <UButton
      v-else
      label="Publish Menu"
      block
      :disabled="busy || !preview || !menu.items.length"
      @click="publish(true)"
    />
    <UAlert
      v-if="catalogue && kitchen && menu.items.length && !preview"
      color="warning"
      title="Check for missing Items or Kitchen currency before publishing."
    />
    <UAlert v-if="error" color="error" :title="error" />
    <UModal v-model:open="open" title="Customer preview" fullscreen>
      <template #body
        ><KitchenMenuCustomer v-if="preview" :menu="preview"
      /></template>
    </UModal>
  </UPageList>
</template>

<script setup lang="ts">
import type { KitchenItem } from '../../Kitchen/records/Item/shared/item.model'
import { customerRows } from '../shared/sections'
import type { Menu, MenuChanges } from '../shared/menu.model'

const props = defineProps<{
  catalogue?: KitchenItem[]
  menu: Menu & { id: string }
  busy: boolean
  update: (changes: MenuChanges, signal: AbortSignal) => Promise<void>
}>()
const { auth: { user }, kitchenId, kitchenDetail: { data: kitchen } } = useKitchenWorkspace()
const open = ref(false)
const error = ref('')
const toast = useToast()
const request = new AbortController()
onScopeDispose(() => request.abort())
const url = computed(
  () =>
    `/menu/${encodeURIComponent(kitchenId.value ?? '')}/${encodeURIComponent(props.menu.id)}`
)
const preview = computed(() => {
  if (!props.catalogue || !kitchen.value) return
  const { name, currency } = kitchen.value
  const catalogue = new Map(props.catalogue.map((item) => [item.id, item]))
  const items = props.menu.items.map((row) => ({
    name: catalogue.get(row.item_id)?.name ?? '',
    description: catalogue.get(row.item_id)?.description ?? '',
    price: row.price,
  }))
  if (
    items.some(
      (item) =>
        !item.name || (item.price !== undefined && !currency)
    )
  )
    return
  return {
    ...props.menu,
    kitchen: name,
    currency,
    items: customerRows(props.menu, items),
  }
})

async function publish(enabled: boolean) {
  error.value = ''
  try {
    await props.update(
      { action: enabled ? 'publish' : 'withdraw' },
      request.signal
    )
    if (!request.signal.aborted)
      toast.add({ title: enabled ? 'Menu published' : 'Menu withdrawn' })
  } catch {
    if (!request.signal.aborted)
      error.value =
        'Could not change publication. Check the saved Menu and try again.'
  }
}

async function copy() {
  try {
    await navigator.clipboard.writeText(
      new URL(url.value, window.location.origin).href
    )
    toast.add({ title: 'Menu link copied' })
  } catch {
    error.value = 'Open the public Menu and copy its address.'
  }
}
</script>
