<!-- projects/fireux/fireux-app/app/components/WorkspaceLayout.vue -->
<template>
  <UDashboardGroup>
    <ProjectWorkspaceSidebar />
    <UDashboardPanel>
      <template #header><UDashboardNavbar title="Workspace" /></template>
      <template #body><main><slot /></main></template>
      <template #footer><ProjectWorkspaceFooter /></template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>
