<!-- packages/extensions/fireux-portfolios/entities/Portfolio/components/Detail.vue -->
<template>
  <UAlert v-if="error" color="error" title="Could not load your Portfolio.">
    <template #actions><UButton label="Retry" @click="refresh()" /></template>
  </UAlert>
  <UPageHeader v-else-if="portfolio" :title="portfolio.name" :description="portfolio.description" />
  <UProgress v-else-if="status === 'pending'" aria-label="Loading Portfolio" />
</template>

<script setup lang="ts">
const { portfolio, status, error, refresh } = usePortfolioWorkspace()
</script>
