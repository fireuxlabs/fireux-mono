<template>
  <UDashboardGroup unit="rem">
    <KitchenWorkspaceSidebar />
    <UDashboardPanel>
      <template #header><UDashboardNavbar title="Workspace" /></template>
      <template #body><main><slot /></main></template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>

<script setup lang="ts">
useHead({ bodyAttrs: { class: 'misebox-workspace' } })
</script>
