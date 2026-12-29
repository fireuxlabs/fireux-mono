<!-- projects/slap/yellow-velo/app/components/Landing/FeaturedProducts.vue -->
<template>
  <UPageSection
    headline="Fresh in"
    title="Worth a closer look."
    :links="[{ label: 'Explore the shop', to: '/products' }]"
  >
    <UPageGrid v-if="featured.length">
      <UPageCard
        v-for="product in featured"
        :key="product.id"
        :to="`/products/${encodeURIComponent(product.id)}`"
        :title="product.name"
        :description="product.category || 'Yellow Velo'"
      >
        <template v-if="product.image_url" #leading>
          <img :src="product.image_url" :alt="product.image_alt ?? product.name" class="product-image" />
        </template>
        <template #footer>
          <UBadge v-if="product.kind === 'concept'" color="neutral" label="Concept" />
          <span v-else>{{ formatPrice(product.price, product.currency, 'de-CH') ?? 'Ask in the shop' }}</span>
        </template>
      </UPageCard>
    </UPageGrid>
    <UAlert v-else-if="error" title="The shop is temporarily unavailable." color="neutral">
      <template #actions><UButton label="Try again" @click="refresh()" /></template>
    </UAlert>
    <UEmpty v-else-if="status === 'pending'" loading title="Loading the shop…" />
    <UEmpty v-else title="No published products yet" />
  </UPageSection>
</template>

<script setup lang="ts">
import { formatPrice } from 'fireux-core/format-price'

const { data, error, status, refresh } = await useProduct().read()
const featured = computed(() => {
  const products = data.value ?? []
  const bikes = products.filter(product => product.category === 'Bicycles').slice(0, 2)
  const apparel = products.find(product => product.category === 'Apparel')
  if (apparel) bikes.push(apparel)
  return bikes.length ? bikes : products.slice(0, 3)
})
</script>

<style scoped>
.product-image {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}
</style>
