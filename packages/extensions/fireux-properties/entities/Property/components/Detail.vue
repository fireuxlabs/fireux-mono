<template>
  <UAlert v-if="error" color="error" title="Could not load your Property.">
    <template #actions><UButton label="Retry" @click="refresh()" /></template>
  </UAlert>
  <UPageHeader v-else-if="property" :title="property.name" :description="property.description" />
  <UProgress v-else aria-label="Loading Property" />
</template>

<script setup lang="ts">
const { propertyDetail } = defineProps<{
  propertyDetail: ReturnType<ReturnType<typeof useProperty>['detail']>
}>()
const { data: property, error, refresh } = propertyDetail
</script>
