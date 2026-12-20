<template>
  <UAlert v-if="error" color="error" title="Could not load your Agency.">
    <template #actions><UButton label="Retry" @click="refresh()" /></template>
  </UAlert>
  <UPageHeader v-else-if="agency" :title="agency.name" :description="agency.description" />
  <UProgress v-else aria-label="Loading Agency" />
</template>

<script setup lang="ts">
const { agencyDetail } = defineProps<{
  agencyDetail: ReturnType<ReturnType<typeof useAgency>['detail']>
}>()
const { data: agency, error, refresh } = agencyDetail
</script>
