<template>
  <ProductDetailCard v-if="data" :product="data" />
  <UEmpty
    v-else-if="error?.statusCode === 404"
    title="Produkt nicht gefunden"
  />
  <UAlert v-else-if="error" color="error" variant="subtle" title="Das Produkt konnte nicht geladen werden." />
  <UEmpty v-else-if="status === 'pending'" loading title="Produkt wird geladen …" />
</template>

<script setup lang="ts">
const props = defineProps<{ id: string }>()
const { data, error, status } = await useFetch(
  `/api/product/${encodeURIComponent(props.id)}/detail`,
  { retry: 0 },
)
</script>
