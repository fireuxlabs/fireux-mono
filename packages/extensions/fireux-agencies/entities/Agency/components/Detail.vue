<!-- packages/extensions/fireux-agencies/entities/Agency/components/Detail.vue -->
<template>
  <UAlert v-if="error" color="error" title="Could not load your Agency.">
    <template #actions><UButton label="Retry" @click="refresh()" /></template>
  </UAlert>
  <UPageHeader v-else-if="agency" :title="agency.name" :description="agency.description" />
  <UProgress v-else-if="status === 'pending'" aria-label="Loading Agency" />
</template>

<script setup lang="ts">
const { agency, status, error, refresh } = useAgencyWorkspace()
</script>
