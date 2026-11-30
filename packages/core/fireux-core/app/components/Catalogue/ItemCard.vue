<template>
  <UPageCard :title="item.name || 'Unnamed item'" :description="item.description">
    <template v-if="to" #title>
      <ULink :to="to">{{ item.name || 'Unnamed item' }}</ULink>
    </template>
    <template v-if="showImage && item.image" #header>
      <img :src="item.image" alt="" width="520" referrerpolicy="no-referrer">
    </template>
    <template v-if="$slots.default || priceLabel" #footer>
      <slot />
      <p v-if="priceLabel">{{ priceLabel }}</p>
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { Item } from '../../../shared/types/item'

const props = defineProps<{ item: Item; to?: string; showImage?: boolean }>()
const priceLabel = computed(() => {
  const { price, currency_code } = props.item
  return price === undefined ? undefined : formatItemPrice(price, currency_code)
})
</script>
