<!-- packages/extensions/fireux-portfolios/entities/Portfolio/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card record-cell"
    :as="{ title: 'h2' }"
    :aria-label="portfolio.name"
    :description="portfolio.description"
    :to="to === false ? undefined : to ?? `/portfolios/${encodeURIComponent(portfolio.id)}`"
    :prefetch="false"
  >
    <template #title>
      <PortfolioPill :portfolio="portfolio" :logo-src="logoSrc" />
      <span v-if="to !== false" class="record-link" aria-hidden="true"><UIcon name="i-lucide-arrow-up-right" /></span>
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { PortfolioRead } from '../shared/portfolio.model'

const { to = undefined } = defineProps<{ portfolio: PortfolioRead; logoSrc?: string; to?: string | false }>()
</script>
