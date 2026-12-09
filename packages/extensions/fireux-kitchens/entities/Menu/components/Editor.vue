<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Editor.vue -->
<template>
  <UButton :to="basePath" label="Back to Menus" color="neutral" variant="ghost" />
  <UEmpty v-if="readError" title="Menu unavailable" />
  <template v-if="menu">
    <UPageHeader :title="menu.name" :description="menu.visible ? 'Published' : 'Private draft'" />

    <UFieldGroup v-if="kitchen?.editingAvailable || publicPath">
      <UButton
        v-if="kitchen?.editingAvailable"
        :label="menu.visible ? 'Unpublish' : 'Publish'"
        disabled
      />
      <UButton v-if="publicPath" :to="publicPath" target="_blank" external label="Open public Menu" color="neutral" variant="outline" />
      <UButton v-if="publicPath" :label="copied ? 'Link copied' : 'Copy link'" color="neutral" variant="outline" @click="copyLink" />
    </UFieldGroup>

    <UButton v-if="kitchen?.editingAvailable" label="Add to Menu" disabled />
    <UAlert v-if="error" color="error" :description="error" />

    <UEmpty v-if="!menu.items.length" title="No MenuItems yet" />
    <ol v-else>
      <li v-for="item in menu.items" :key="item.item_id">
        <UCard>
          <h3>{{ item.name }}</h3>
          <p v-if="item.description">{{ item.description }}</p>
          <p>{{ formatPrice(item.price, currency) ?? 'Unpriced' }}</p>
          <UFieldGroup v-if="kitchen?.editingAvailable">
            <UButton :aria-label="'Move ' + item.name + ' up'" label="Move up" disabled />
            <UButton :aria-label="'Move ' + item.name + ' down'" label="Move down" disabled />
            <UButton :aria-label="'Remove ' + item.name" label="Remove" color="neutral" disabled />
            <UButton label="Save price" disabled />
            <UButton v-if="item.price !== undefined" label="Clear price" color="neutral" disabled />
          </UFieldGroup>
        </UCard>
      </li>
    </ol>
  </template>
</template>

<script setup lang="ts">
import { formatPrice } from 'fireux-core/format-price'
import { isCurrency } from 'fireux-core/currency'

const props = defineProps<{ id?: string; menuId?: string; basePath: string }>()
const { data: kitchen } = useKitchen({ id: props.id })
const { data: menu, error: readError } = useMenu({ kitchenId: props.id, menuId: props.menuId })
const error = ref('')
const copied = ref(false)
const publicPath = computed(() => kitchen.value?.publicMenuAvailable && menu.value?.visible && props.id
  ? `/menu/${encodeURIComponent(props.id)}/${encodeURIComponent(menu.value.id)}`
  : undefined)

const currency = computed(() => {
  const value = kitchen.value?.currency
  return isCurrency(value) ? value : undefined
})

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
</script>
