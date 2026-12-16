<!-- projects/misebox/misebox-app/app/components/WorkspaceLayout.vue -->
<template>
  <UDashboardGroup>
    <KitchenWorkspaceSidebar />
    <UDashboardPanel>
      <template #header><UDashboardNavbar title="Workspace" /></template>
      <template #body><main><slot /></main></template>
      <template #footer><KitchenWorkspaceFooter /></template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>
