<!-- packages/extensions/fireux-properties/entities/Property/components/Collection.vue -->
<template>
  <UPageGrid>
    <PropertyCell
      v-for="property in properties"
      :key="property.id"
      :property="property"
    />
  </UPageGrid>
</template>

<script setup lang="ts">
const { data: properties } = await useProperty().read()
</script>
