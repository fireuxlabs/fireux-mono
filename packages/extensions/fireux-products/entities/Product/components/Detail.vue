<!-- packages/extensions/fireux-products/entities/Product/components/Detail.vue -->
<template>
  <ProductDetailCard v-if="status === 'success' && data && data.id === props.id" :product="data" />
  <UEmpty
    v-else-if="error?.statusCode === 404"
    title="Produkt nicht gefunden"
  />
  <UAlert v-else-if="error" color="error" variant="subtle" title="Das Produkt konnte nicht geladen werden." />
  <UEmpty v-else-if="status === 'pending'" loading title="Produkt wird geladen …" />
</template>

<script setup lang="ts">
const props = defineProps<{ id: string }>()
const { data, error, status } = await useProduct().read(() => props.id)
</script>
