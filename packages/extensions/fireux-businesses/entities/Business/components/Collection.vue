<!-- packages/extensions/fireux-businesses/entities/Business/components/Collection.vue -->
<template>
  <UPageGrid>
    <BusinessCell
      v-for="business in businesses"
      :key="business.id"
      :business="business"
    />
  </UPageGrid>
</template>

<script setup lang="ts">
const { data: businesses } = await useBusiness().read()
</script>
