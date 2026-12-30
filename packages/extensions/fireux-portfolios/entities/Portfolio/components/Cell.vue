<!-- packages/extensions/fireux-portfolios/entities/Portfolio/components/Cell.vue -->
<template>
  <UPageCard
    :to="`/portfolios/${encodeURIComponent(portfolio.id)}`"
    :prefetch="false"
    :as="{ title: 'h2' }"
    :title="portfolio.name"
  >
    <template #title>
      <span class="record-title">
        <PortfolioPill :portfolio="portfolio" />
        <UIcon class="record-arrow" name="i-lucide-arrow-right" aria-hidden="true" />
      </span>
    </template>
    <template v-if="portfolio.description" #description>
      <span class="record-summary">{{ portfolio.description }}</span>
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { PortfolioRead } from '../shared/portfolio.model'

defineProps<{ portfolio: PortfolioRead }>()
</script>

<style scoped>
.record-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: calc(var(--spacing) * 3);
}

.record-arrow {
  flex: none;
  color: var(--ui-text-muted);
}

.record-summary {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
  overflow-wrap: anywhere;
}
</style>
