<!-- packages/extensions/fireux-workspace/app/layouts/workspace.vue -->
<template>
  <UDashboardGroup>
    <WorkspaceDashboardSidebar />
    <WorkspaceDashboardPanel>
      <slot />
    </WorkspaceDashboardPanel>
  </UDashboardGroup>
</template>
