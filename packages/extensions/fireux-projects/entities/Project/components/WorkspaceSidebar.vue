<!-- packages/extensions/fireux-projects/entities/Project/components/WorkspaceSidebar.vue -->
<template>
  <UDashboardSidebar>
    <template #header>
      <NuxtLink to="/workspace"><AppWordmark /></NuxtLink>
    </template>
    <UNavigationMenu :items="navigation" orientation="vertical" aria-label="Workspace" />
  </UDashboardSidebar>
</template>

<script setup lang="ts">
const navigation = [
  { label: 'Overview', icon: 'i-lucide-layout-dashboard', to: '/workspace/overview' },
  { label: 'Ecosystems', icon: 'i-lucide-network', to: '/workspace/ecosystems' },
]
</script>
