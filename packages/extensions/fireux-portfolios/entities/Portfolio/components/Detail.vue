<template>
  <UAlert v-if="error" color="error" title="Could not load your Portfolio.">
    <template #actions><UButton label="Retry" @click="refresh()" /></template>
  </UAlert>
  <UPageHeader v-else-if="portfolio" :title="portfolio.name" :description="portfolio.description" />
  <UProgress v-else aria-label="Loading Portfolio" />
</template>

<script setup lang="ts">
const { portfolioDetail } = defineProps<{
  portfolioDetail: ReturnType<ReturnType<typeof usePortfolio>['detail']>
}>()
const { data: portfolio, error, refresh } = portfolioDetail
</script>
