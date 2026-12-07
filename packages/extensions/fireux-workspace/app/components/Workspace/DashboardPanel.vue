<!-- packages/extensions/fireux-workspace/app/components/Workspace/DashboardPanel.vue -->
<template>
  <UDashboardPanel>
    <template #header>
      <WorkspaceDashboardNavbar />
    </template>

    <template #body>
      <main>
        <slot />
      </main>
    </template>
  </UDashboardPanel>
</template>
