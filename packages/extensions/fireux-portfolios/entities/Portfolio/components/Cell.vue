<!-- packages/extensions/fireux-portfolios/entities/Portfolio/components/Cell.vue -->
<template>
  <UPageCard
    variant="ghost"
    :title="portfolio.name"
    :description="portfolio.description"
    :to="`/portfolios/${encodeURIComponent(portfolio.id)}`"
    :prefetch="false"
  />
</template>

<script setup lang="ts">
import type { PortfolioRead } from '../shared/portfolio.model'

defineProps<{ portfolio: PortfolioRead }>()
</script>
