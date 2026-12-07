<!-- packages/extensions/fireux-workspace/app/components/Workspace/DashboardNavbar.vue -->
<template>
  <UDashboardNavbar :title="selectedEntity?.name ?? 'Workspace'" />
</template>

<script setup lang="ts">
const selectedEntity = useWorkspaceSelection()
</script>
