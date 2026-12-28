<!-- packages/extensions/fireux-products/entities/Product/components/Collection.vue -->
<template>
  <section aria-label="Katalog" class="product-collection">
    <UPageHeader :as="{ title: 'h2' }" title="Katalog" />
    <UAlert v-if="error" color="error" variant="subtle" title="Der Katalog konnte nicht geladen werden." />
    <UEmpty v-else-if="status === 'pending'" loading title="Katalog wird geladen …" />
    <UEmpty v-else-if="!data?.length" title="Der Katalog ist noch leer." />
    <UPageGrid v-else>
      <ProductDetailCard
        v-for="product in data"
        :key="product.id"
        :product="product"
        :to="`/products/${encodeURIComponent(product.id)}`"
      />
    </UPageGrid>
  </section>
</template>

<script setup lang="ts">
const { data, error, status } = await useProduct().read()
</script>

<style scoped>
.product-collection {
  display: grid;
  gap: calc(var(--spacing) * 6);
  margin-block-end: calc(var(--spacing) * 10);
}
</style>
