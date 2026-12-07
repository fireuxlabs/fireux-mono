<!-- projects/misebox/misebox-app/app/Kitchen/components/Workspace/ItemDetail.vue -->
<template>
  <MiseboxItemDetail v-if="item" :item="item">
    <p v-if="recordedPrice !== undefined">Previously recorded price: {{ recordedPrice }}</p>
    <KitchenItemForm
      v-if="data?.source === 'items' && kitchen?.editingAvailable"
      :key="item.id"
      :item="item"
      :save-changes="update"
    />
  </MiseboxItemDetail>
</template>

<script setup lang="ts">
import { formatPrice } from 'fireux-core/format-price'
import MiseboxItemDetail from 'fireux-misebox/item/Detail.vue'

const { kitchenId, itemId } = defineProps<{ kitchenId?: string; itemId?: string }>()
const { kitchen: { data: kitchen }, capabilities } = useKitchenWorkspace(kitchenId)
const { data, update } = capabilities.items.detail(itemId)
const item = computed(() => data.value?.item)
const recordedPrice = computed(() => formatPrice(item.value?.price, item.value?.currency_code))
</script>
