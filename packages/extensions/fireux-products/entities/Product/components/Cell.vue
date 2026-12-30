<!-- packages/extensions/fireux-products/entities/Product/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card"
    :as="{ title: 'h2' }"
    :aria-label="product.name"
    :description="product.description"
    :to="`/products/${encodeURIComponent(product.id)}`"
    :prefetch="false"
  >
    <template v-if="product.image_url" #header>
      <img
        class="product-image"
        :src="product.image_url"
        :alt="product.image_alt ?? ''"
        loading="lazy"
        referrerpolicy="no-referrer"
      >
    </template>
    <template #title>
      {{ product.name }}
      <UIcon name="i-lucide-arrow-right" class="record-link" aria-hidden="true" />
    </template>
    <template #footer>
      <ProductPill :product="product" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { ProductRead } from '../shared/product.model'

defineProps<{ product: ProductRead }>()
</script>

<style scoped>
.product-image {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: var(--ui-radius);
}
</style>
