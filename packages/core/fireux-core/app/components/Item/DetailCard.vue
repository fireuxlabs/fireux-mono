<template>
  <UPageCard :title="item.name || 'Unnamed item'" :description="item.description" :to="to">
    <template v-if="!to && item.image" #header>
      <img :src="item.image" alt="" width="520" referrerpolicy="no-referrer">
    </template>
    <UBadge v-if="item.item_kind" color="neutral" variant="subtle" :label="item.item_kind" />
    <p v-if="priceLabel">{{ priceLabel }}</p>
    <slot />
  </UPageCard>
</template>

<script setup lang="ts">
import type { Item } from '../../../shared/types/item'

const props = defineProps<{ item: Item; to?: string; currency?: string }>()

const priceLabel = computed(() => {
  const { price } = props.item
  if (price === undefined) return
  const currency = props.currency
  return currency && /^[A-Z]{3}$/i.test(currency)
    ? new Intl.NumberFormat('en-CH', { style: 'currency', currency, currencyDisplay: 'code' }).format(price)
    : String(price)
})
</script>
