<!-- projects/fireux/fireux-app/app/components/WorkspaceLayout.vue -->
<template>
  <UDashboardGroup unit="rem">
    <ProjectWorkspaceSidebar />
    <UDashboardPanel>
      <template #header><UDashboardNavbar title="Workspace" /></template>
      <template #body><main><slot /></main></template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>
