<!-- projects/granite/granite-app/app/components/Workspace/Footer.vue -->
<template>
  <PortfolioPill v-if="portfolio" :portfolio="portfolio" to="/workspace" />
  <UserPill />
</template>

<script setup lang="ts">
const { portfolio } = usePortfolioWorkspace()
</script>
