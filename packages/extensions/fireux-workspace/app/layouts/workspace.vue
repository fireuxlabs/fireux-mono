<!-- packages/extensions/fireux-workspace/app/layouts/workspace.vue -->
<template>
  <UDashboardGroup>
    <WorkspaceDashboardSidebar>
      <slot name="navigation" />
      <template v-if="$slots.switcher" #switcher>
        <slot name="switcher" />
      </template>
    </WorkspaceDashboardSidebar>
    <WorkspaceDashboardPanel>
      <slot />
    </WorkspaceDashboardPanel>
  </UDashboardGroup>
</template>
