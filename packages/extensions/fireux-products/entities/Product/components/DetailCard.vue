<!-- packages/extensions/fireux-products/entities/Product/components/DetailCard.vue -->
<template>
  <UPageCard :to="to" :description="product.description">
    <template v-if="product.image_url" #header>
      <img
        class="product-image"
        :class="{ 'product-image-detail': !to }"
        :src="product.image_url"
        :alt="product.image_alt ?? ''"
        :loading="to ? 'lazy' : 'eager'"
      >
    </template>
    <template #title>
      <h3 v-if="to">{{ product.name }}</h3>
      <h1 v-else>{{ product.name }}</h1>
    </template>
    <template v-if="product.category || product.kind === 'concept' || formattedPrice" #footer>
      <div class="product-facts">
        <span v-if="product.category">{{ product.category }}</span>
        <UBadge v-if="product.kind === 'concept'" color="neutral" variant="subtle">
          Entwurf · Noch nicht bestellbar
        </UBadge>
        <strong v-if="formattedPrice">{{ formattedPrice }}</strong>
      </div>
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
const props = defineProps<{
  product: {
    name: string
    description?: string
    category?: string
    image_url?: string
    image_alt?: string
    kind: 'concept' | 'product'
    price?: number
    currency?: string
  }
  to?: string
}>()

const formattedPrice = computed(() => {
  const { price, currency } = props.product
  if (price === undefined || !currency) return
  return new Intl.NumberFormat('de-CH', { style: 'currency', currency }).format(price)
})
</script>

<style scoped>
.product-image {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: var(--ui-radius);
}

.product-image-detail {
  max-block-size: 32rem;
  object-fit: contain;
  background: var(--ui-bg-muted);
}

.product-facts {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: calc(var(--spacing) * 2) calc(var(--spacing) * 3);
  color: var(--ui-text-muted);
}
</style>
