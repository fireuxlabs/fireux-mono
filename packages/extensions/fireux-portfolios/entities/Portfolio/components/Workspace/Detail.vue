<!-- packages/extensions/fireux-portfolios/entities/Portfolio/components/Workspace/Detail.vue -->
<template>
  <WorkspaceDetail
    label="Portfolio"
    :entity="portfolio"
    :status="status"
    :refresh="refresh"
    :create="create"
    :update="update"
  >
    <template #title>
      <PortfolioPill v-if="portfolio" :portfolio="portfolio" />
    </template>
    <template #create="{ submit, loading }">
      <PortfolioWorkspaceCreate :loading="loading" @submit="submit" />
    </template>
  </WorkspaceDetail>
</template>

<script setup lang="ts">
const { portfolio, status, refresh, create, update } = usePortfolioWorkspace()
</script>
