<!-- packages/extensions/fireux-workspace/app/layouts/workspace.vue -->
<template>
  <UDashboardGroup unit="rem">
    <UDashboardSidebar class="workspace-sidebar" :ui="{ footer: 'flex-col items-stretch' }">
      <template #header>
        <NuxtLink to="/workspace"><AppWordmark /></NuxtLink>
      </template>
      <WorkspaceNavigation :overview="overview" />
      <template #footer>
        <WorkspaceFooter />
      </template>
    </UDashboardSidebar>
    <UDashboardPanel>
      <template #header><UDashboardNavbar title="Workspace" /></template>
      <template #body><main><slot /></main></template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>

<script setup lang="ts">
const overview = { label: 'Overview', icon: 'i-lucide-layout-dashboard', to: '/workspace/overview' }
</script>
