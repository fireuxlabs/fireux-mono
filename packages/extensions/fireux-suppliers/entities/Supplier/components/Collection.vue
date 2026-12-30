<!-- packages/extensions/fireux-suppliers/entities/Supplier/components/Collection.vue -->
<template>
  <UPageGrid>
    <SupplierCell
      v-for="supplier in suppliers"
      :key="supplier.id"
      :supplier="supplier"
    />
  </UPageGrid>
</template>

<script setup lang="ts">
const { data: suppliers } = await useSupplier().read()
</script>
