<!-- packages/extensions/fireux-products/entities/Product/components/Pill.vue -->
<template>
  <span v-if="product.category || product.kind === 'concept' || formattedPrice" class="product-facts">
    <UBadge v-if="product.category" color="neutral" variant="subtle">{{ product.category }}</UBadge>
    <UBadge v-if="product.kind === 'concept'" color="neutral" variant="soft">Entwurf · Noch nicht bestellbar</UBadge>
    <strong v-if="formattedPrice">{{ formattedPrice }}</strong>
  </span>
</template>

<script setup lang="ts">
import type { ProductRead } from '../shared/product.model'

const props = defineProps<{ product: ProductRead }>()

const formattedPrice = computed(() => {
  const { price, currency } = props.product
  if (price === undefined || !currency) return
  return new Intl.NumberFormat('de-CH', { style: 'currency', currency }).format(price)
})
</script>

<style scoped>
.product-facts {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: calc(var(--spacing) * 2);
  color: var(--ui-text-highlighted);
}
</style>
