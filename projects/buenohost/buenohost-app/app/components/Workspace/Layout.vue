<template>
  <UDashboardGroup unit="rem">
    <WorkspaceSidebar :items="[]">
      <template #footer><PropertyWorkspaceFooter /></template>
    </WorkspaceSidebar>
    <UDashboardPanel>
      <template #header><UDashboardNavbar title="Workspace" /></template>
      <template #body><main><slot /></main></template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>
