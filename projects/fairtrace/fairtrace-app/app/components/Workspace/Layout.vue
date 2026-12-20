<template>
  <UDashboardGroup unit="rem">
    <WorkspaceSidebar :items="[]">
      <template #footer><AgencyWorkspaceFooter /></template>
    </WorkspaceSidebar>
    <UDashboardPanel>
      <template #header><UDashboardNavbar title="Workspace" /></template>
      <template #body>
        <main><slot /></main>
        <footer><UBadge color="neutral" variant="subtle" label="Local preview · Fictional data only" /></footer>
      </template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>
