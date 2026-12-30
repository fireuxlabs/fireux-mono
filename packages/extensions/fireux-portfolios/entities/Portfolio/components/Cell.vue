<!-- packages/extensions/fireux-portfolios/entities/Portfolio/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card"
    :as="{ title: 'h2' }"
    :aria-label="portfolio.name"
    :description="portfolio.description"
    :to="`/portfolios/${encodeURIComponent(portfolio.id)}`"
    :prefetch="false"
  >
    <template #title>
      <PortfolioPill :portfolio="portfolio" />
      <UIcon name="i-lucide-arrow-right" class="record-link" aria-hidden="true" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { PortfolioRead } from '../shared/portfolio.model'

defineProps<{ portfolio: PortfolioRead }>()
</script>
