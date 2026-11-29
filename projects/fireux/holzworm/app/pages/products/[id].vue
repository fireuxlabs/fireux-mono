<template>
  <UContainer class="product-page">
    <nav aria-label="Katalog">
      <UButton to="/" label="Zurück zum Katalog" color="neutral" variant="outline" />
    </nav>
    <ProductDetail :id="id" :key="id" />
  </UContainer>
</template>

<script setup lang="ts">
const route = useRoute()
const id = computed(() => String(route.params.id))
</script>

<style scoped>
.product-page {
  display: grid;
  gap: calc(var(--spacing) * 5);
  padding-block: calc(var(--spacing) * 6) calc(var(--spacing) * 10);
}
</style>
