<!-- packages/extensions/fireux-portfolios/entities/Portfolio/components/Collection.vue -->
<template>
  <UPageGrid>
    <PortfolioCell
      v-for="portfolio in portfolios"
      :key="portfolio.id"
      :portfolio="portfolio"
    />
  </UPageGrid>
</template>

<script setup lang="ts">
const { data: portfolios } = await usePortfolio().read()
</script>
