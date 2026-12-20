<template>
  <UDashboardGroup unit="rem">
    <WorkspaceSidebar>
      <template #footer><PortfolioWorkspaceFooter /></template>
    </WorkspaceSidebar>
    <UDashboardPanel>
      <template #header><UDashboardNavbar title="Workspace" /></template>
      <template #body><main><slot /></main></template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>
