<!-- packages/extensions/fireux-workspace/app/components/Workspace/DashboardPanel.vue -->
<template>
  <UDashboardPanel>
    <template #header>
      <UDashboardNavbar :title="title || 'Workspace'" />
    </template>

    <template #body>
      <main>
        <slot />
      </main>
    </template>
  </UDashboardPanel>
</template>

<script setup lang="ts">
defineProps<{ title?: string }>()
</script>
