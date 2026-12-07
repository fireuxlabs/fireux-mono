<!-- packages/extensions/fireux-kitchens/app/Menu/components/Editor.vue -->
<template>
  <UButton :to="basePath" label="Back to Menus" color="neutral" variant="ghost" />
  <UEmpty v-if="readError" title="Menu unavailable" />
  <template v-if="menu">
    <UPageHeader :title="menu.name" :description="menu.visible ? 'Published' : 'Private draft'" />

    <UFieldGroup v-if="kitchen?.editingAvailable || publicPath">
      <UButton
        v-if="kitchen?.editingAvailable"
        :label="menu.visible ? 'Unpublish' : 'Publish'"
        :disabled="saving"
        @click="setPublication(!menu.visible)"
      />
      <UButton v-if="publicPath" :to="publicPath" target="_blank" external label="Open public Menu" color="neutral" variant="outline" />
      <UButton v-if="publicPath" :label="copied ? 'Link copied' : 'Copy link'" color="neutral" variant="outline" @click="copyLink" />
    </UFieldGroup>

    <UForm v-if="kitchen?.editingAvailable" :state="form" :disabled="saving" @submit="addItem">
      <UFormField label="Kitchen Item" name="itemId">
        <USelect v-model="form.itemId" :items="choices" placeholder="Choose an Item" />
      </UFormField>
      <UButton label="Add to Menu" type="submit" :disabled="!form.itemId" />
    </UForm>
    <p v-if="kitchen?.editingAvailable && catalogue?.truncated">Showing the first 50 KitchenItems.</p>
    <p v-if="kitchen?.editingAvailable && !currency">Set the Kitchen currency in Overview to enter selling prices.</p>
    <UAlert v-if="error" color="error" :description="error" />

    <UEmpty v-if="!menu.items.length" title="No MenuItems yet" />
    <ol v-else>
      <li v-for="(item, index) in menu.items" :key="item.item_id">
        <UCard>
          <h3>{{ item.name }}</h3>
          <p v-if="item.description">{{ item.description }}</p>
          <p>{{ formatPrice(item.price, currency) ?? 'Unpriced' }}</p>
          <UFieldGroup v-if="kitchen?.editingAvailable">
            <UButton :aria-label="'Move ' + item.name + ' up'" label="Move up" :disabled="saving || index === 0" @click="apply({ action: 'move', itemId: item.item_id, direction: 'up' })" />
            <UButton :aria-label="'Move ' + item.name + ' down'" label="Move down" :disabled="saving || index === menu.items.length - 1" @click="apply({ action: 'move', itemId: item.item_id, direction: 'down' })" />
            <UButton :aria-label="'Remove ' + item.name" label="Remove" color="neutral" :disabled="saving" @click="apply({ action: 'remove', itemId: item.item_id })" />
          </UFieldGroup>
          <form v-if="kitchen?.editingAvailable && currency" @submit.prevent="savePrice(item.item_id, $event)">
            <UFormField :label="`Selling price for ${item.name} (${currency})`">
              <UInput :key="item.price ?? 'unpriced'" :model-value="item.price" name="price" type="number" min="0" step="0.01" :disabled="saving" />
            </UFormField>
            <UButton label="Save price" type="submit" :disabled="saving" />
            <UButton v-if="item.price !== undefined" label="Clear price" type="button" color="neutral" :disabled="saving" @click="apply({ action: 'price', itemId: item.item_id, price: null })" />
          </form>
        </UCard>
      </li>
    </ol>
  </template>
</template>

<script setup lang="ts">
import { formatPrice } from 'fireux-core/format-price'
import { isCurrency } from 'fireux-core/currency'
import type { MenuChange } from '../../../shared/Menu/menu.model'

const props = defineProps<{ id?: string; menuId?: string; basePath: string }>()
const { data: kitchen, capabilities } = useKitchen({ id: props.id })
const { data: menu, error: readError, change, saving } = useMenu({ kitchenId: props.id, menuId: props.menuId })
const { data: catalogue } = capabilities.items.collection()
const form = reactive({ itemId: '' })
const error = ref('')
const copied = ref(false)
const publicPath = computed(() => kitchen.value?.publicMenuAvailable && menu.value?.visible && props.id
  ? `/menu/${encodeURIComponent(props.id)}/${encodeURIComponent(menu.value.id)}`
  : undefined)

const currency = computed(() => {
  const value = kitchen.value?.currency
  return isCurrency(value) ? value : undefined
})
const choices = computed(() => {
  const placed = new Set(menu.value?.items.map(({ item_id }) => item_id))
  return catalogue.value?.source === 'items'
    ? catalogue.value.rows.filter(item => item.name && !placed.has(item.id)).map(item => ({ label: item.name, value: item.id }))
    : []
})

async function apply(changes: MenuChange) {
  if (saving.value) return
  error.value = ''
  try {
    return await change(changes)
  } catch (cause) {
    const response = cause as { statusCode?: number; statusMessage?: string }
    error.value = ([400, 409].includes(response.statusCode ?? 0) && response.statusMessage) || 'Could not save the Menu.'
  }
}

async function setPublication(visible: boolean) {
  copied.value = false
  await apply({ action: visible ? 'publish' : 'unpublish' })
}

async function copyLink() {
  const path = publicPath.value
  if (!path) return
  error.value = ''
  try {
    await navigator.clipboard.writeText(new URL(path, window.location.origin).href)
    copied.value = true
  } catch {
    error.value = 'Open the public Menu to copy its address.'
  }
}

async function addItem() {
  if (form.itemId && await apply({ action: 'add', itemId: form.itemId })) form.itemId = ''
}

function savePrice(itemId: string, event: SubmitEvent) {
  if (!(event.currentTarget instanceof HTMLFormElement)) return
  const amount = new FormData(event.currentTarget).get('price')
  if (typeof amount === 'string') return apply({ action: 'price', itemId, price: amount === '' ? null : Number(amount) })
}
</script>
