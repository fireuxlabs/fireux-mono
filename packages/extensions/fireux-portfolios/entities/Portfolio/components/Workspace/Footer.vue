<template>
  <UButton
    v-if="portfolio"
    :label="portfolio.name"
    icon="i-lucide-house"
    to="/workspace"
    color="neutral"
    variant="ghost"
  />
</template>

<script setup lang="ts">
const { portfolio } = usePortfolioWorkspace()
</script>
