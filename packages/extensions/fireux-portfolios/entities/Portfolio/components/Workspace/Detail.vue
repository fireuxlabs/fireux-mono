<!-- packages/extensions/fireux-portfolios/entities/Portfolio/components/Workspace/Detail.vue -->
<template>
  <WorkspaceDetail label="Portfolio" :entity="portfolio" :status="status" :refresh="refresh" />
</template>

<script setup lang="ts">
const { portfolio, status, refresh } = usePortfolioWorkspace()
</script>
