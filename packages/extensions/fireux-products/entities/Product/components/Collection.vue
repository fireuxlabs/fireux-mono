<!-- packages/extensions/fireux-products/entities/Product/components/Collection.vue -->
<template>
  <UPageGrid>
    <ProductCell
      v-for="product in products"
      :key="product.id"
      :product="product"
    />
  </UPageGrid>
</template>

<script setup lang="ts">
const { data: products } = await useProduct().read()
</script>
