<!-- packages/extensions/fireux-workspace/app/components/Workspace/DashboardPanel.vue -->
<template>
  <UDashboardPanel />
</template>

<script setup lang="ts">
const props = defineProps<{ useWorkspace?: () => void }>()
const setupWorkspace = props.useWorkspace ?? useWorkspace
setupWorkspace()
</script>
