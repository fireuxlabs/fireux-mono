<!-- packages/extensions/fireux-properties/entities/Property/components/Detail.vue -->
<template>
  <UAlert v-if="error" color="error" title="Could not load your Property.">
    <template #actions><UButton label="Retry" @click="refresh()" /></template>
  </UAlert>
  <UPageHeader v-else-if="property" :title="property.name" :description="property.description" />
  <UProgress v-else-if="status === 'pending'" aria-label="Loading Property" />
</template>

<script setup lang="ts">
const { property, status, error, refresh } = usePropertyWorkspace()
</script>
