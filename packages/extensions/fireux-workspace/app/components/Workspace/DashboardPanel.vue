<!-- packages/extensions/fireux-workspace/app/components/Workspace/DashboardPanel.vue -->
<template>
  <UDashboardPanel>
    <template #body>
      <main>{{ greeting }}</main>
    </template>
  </UDashboardPanel>
</template>

<script setup lang="ts">
const greeting = inject(workspaceGreetingKey)
</script>
