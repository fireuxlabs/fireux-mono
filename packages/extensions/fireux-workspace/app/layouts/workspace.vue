<!-- packages/extensions/fireux-workspace/app/layouts/workspace.vue -->
<template>
  <UDashboardGroup>
    <WorkspaceDashboardSidebar />

    <UDashboardPanel>
      <template #body>
        <main>{{ message }}</main>
      </template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>

<script setup lang="ts">
const props = defineProps<{ useWorkspace?: () => string }>()
const message = (props.useWorkspace ?? useWorkspace)()
</script>
