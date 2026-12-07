<!-- packages/extensions/fireux-workspace/app/layouts/workspace.vue -->
<template>
  <UDashboardGroup>
    <WorkspaceDashboardSidebar />
    <WorkspaceDashboardPanel :use-workspace="props.useWorkspace" />
  </UDashboardGroup>
</template>

<script setup lang="ts">
const props = defineProps<{ useWorkspace?: () => void }>()
</script>
