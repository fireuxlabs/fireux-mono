<!-- projects/fireux/holzworm/app/pages/products/[id].vue -->
<template>
  <UContainer class="product-page">
    <nav aria-label="Katalog">
      <UButton to="/" label="Zurück zum Katalog" color="neutral" variant="outline" />
    </nav>
    <ProductDetail :id="id" />
  </UContainer>
</template>

<script setup lang="ts">
definePageMeta({ props: true })
defineProps<{ id: string }>()
</script>

<style scoped>
.product-page {
  display: grid;
  gap: calc(var(--spacing) * 5);
  padding-block: calc(var(--spacing) * 6) calc(var(--spacing) * 10);
}
</style>
