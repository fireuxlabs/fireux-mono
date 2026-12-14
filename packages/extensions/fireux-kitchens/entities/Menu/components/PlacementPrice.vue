<!-- packages/extensions/fireux-kitchens/entities/Menu/components/PlacementPrice.vue -->
<template>
  <UFormField :label="`Price for ${name ?? placement.item_id}`" :error="error">
    <UInput
      :model-value="draft ?? placement.price?.toString() ?? ''"
      inputmode="decimal"
      :placeholder="currency"
      :disabled="busy"
      @update:model-value="edit"
    />
  </UFormField>
  <UFieldGroup>
    <UButton label="Set price" :disabled="busy || !currency || !draft?.trim()" @click="setPrice" />
    <UButton
      label="Clear price"
      color="neutral"
      :disabled="busy || placement.price === undefined"
      @click="savePrice(null)"
    />
  </UFieldGroup>
</template>

<script setup lang="ts">
import { isItemPrice } from 'fireux-core/item'
import type { MenuChanges, MenuPlacement } from '../server/menu.model'

const props = defineProps<{
  placement: MenuPlacement
  name?: string
  currency?: string
  busy: boolean
  save: (changes: MenuChanges) => Promise<boolean>
}>()

const draft = ref<string>()
const error = ref<string>()

function edit(value: string) {
  draft.value = value
  error.value = undefined
}

function setPrice() {
  const value = draft.value?.trim()
  const price = value ? Number(value.replace(',', '.')) : NaN
  if (!isItemPrice(price)) {
    error.value = 'Enter a non-negative price with up to two decimals.'
    return
  }
  return savePrice(price)
}

async function savePrice(price: number | null) {
  if (await props.save({ action: 'price', itemId: props.placement.item_id, price })) {
    draft.value = undefined
    error.value = undefined
  }
}
</script>
