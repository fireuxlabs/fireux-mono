<!-- projects/misebox/baeren-ringgenberg/native/app/components/WorkspaceLayout.vue -->
<template>
  <UDashboardGroup>
    <UDashboardSidebar>
      <template #header><NuxtLink to="/kitchens"><AppWordmark /></NuxtLink></template>
      <UNavigationMenu
        :items="[{ label: 'My kitchens', icon: 'i-lucide-chef-hat', to: '/kitchens' }]"
        orientation="vertical"
      />
    </UDashboardSidebar>
    <UDashboardPanel>
      <template #header><UDashboardNavbar title="Workspace" /></template>
      <template #body><main><slot /></main></template>
      <template #footer><UButton to="/" label="Account" variant="link" /></template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>
