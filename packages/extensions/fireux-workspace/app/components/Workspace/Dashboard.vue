<!-- packages/extensions/fireux-workspace/app/components/Workspace/Dashboard.vue -->
<template>
  <UDashboardGroup>
    <WorkspaceDashboardSidebar>
      <template #navigation>
        <slot name="navigation" />
      </template>
    </WorkspaceDashboardSidebar>
    <UDashboardPanel>
      <template #header>
        <UDashboardNavbar title="Workspace">
          <template #right>
            <span id="workspace-entity-name" />
          </template>
        </UDashboardNavbar>
      </template>

      <template #body>
        <main>
          <slot />
        </main>
      </template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>

<script setup lang="ts">
provideWorkspace()
</script>
