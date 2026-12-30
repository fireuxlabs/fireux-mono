<!-- projects/fireux/holzworm/app/pages/products/[id].vue -->
<template>
  <UContainer class="product-page record-detail">
    <nav aria-label="Katalog">
      <UButton to="/" icon="i-lucide-arrow-left" color="neutral" variant="ghost" label="Zurück zum Katalog" size="lg" />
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
