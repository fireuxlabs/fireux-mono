<!-- packages/extensions/fireux-portfolios/entities/Portfolio/components/Pill.vue -->
<template>
  <span class="record-identity">
    <UAvatar :alt="portfolio.name" size="xl" class="record-monogram" aria-hidden="true" />
    {{ portfolio.name }}
  </span>
</template>

<script setup lang="ts">
import type { PortfolioRead } from '../shared/portfolio.model'

defineProps<{ portfolio: PortfolioRead }>()
</script>
