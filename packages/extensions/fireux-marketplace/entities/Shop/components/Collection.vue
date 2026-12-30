<!-- packages/extensions/fireux-marketplace/entities/Shop/components/Collection.vue -->
<template>
  <UPageGrid>
    <ShopCell
      v-for="shop in shops"
      :key="shop.id"
      :shop="shop"
    />
  </UPageGrid>
</template>

<script setup lang="ts">
const { data: shops } = await useShop().read()
</script>
