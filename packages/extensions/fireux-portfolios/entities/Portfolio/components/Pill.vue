<!-- packages/extensions/fireux-portfolios/entities/Portfolio/components/Pill.vue -->
<template>
  <span class="record-identity">
    <UAvatar as="span" :alt="portfolio.name" size="sm" aria-hidden="true" />
    {{ portfolio.name }}
  </span>
</template>

<script setup lang="ts">
import type { PortfolioRead } from '../shared/portfolio.model'

defineProps<{ portfolio: PortfolioRead }>()
</script>

<style scoped>
.record-identity {
  display: inline-flex;
  align-items: center;
  gap: calc(var(--spacing) * 3);
  overflow-wrap: anywhere;
}
</style>
