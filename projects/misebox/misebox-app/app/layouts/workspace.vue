<!-- projects/misebox/misebox-app/app/layouts/workspace.vue -->
<template>
  <WorkspaceDashboard>
    <template #navigation>
      <UNavigationMenu :items="navigation" orientation="vertical" aria-label="Kitchen" />
    </template>
    <slot />
  </WorkspaceDashboard>
</template>

<script setup lang="ts">
const navigation = [
  { label: 'Kitchen', icon: 'i-lucide-store', to: '/workspace', exact: true },
  { label: 'Items', icon: 'i-lucide-list', to: '/workspace/menus/items' },
  { label: 'Menus', icon: 'i-lucide-book-open', to: '/workspace/menus', exact: true },
  { label: 'Bookings', icon: 'i-lucide-calendar-days', to: '/workspace/bookings' },
  { label: 'Prep', icon: 'i-lucide-chef-hat', to: '/workspace/prep-and-production' },
  { label: 'Purchasing', icon: 'i-lucide-package', to: '/workspace/stock-and-purchasing' },
  { label: 'Food Safety', icon: 'i-lucide-shield-check', to: '/workspace/food-safety' },
  { label: 'Equipment', icon: 'i-lucide-wrench', to: '/workspace/equipment' },
  { label: 'Finance', icon: 'i-lucide-wallet', to: '/workspace/finance' },
  { label: 'Reports', icon: 'i-lucide-chart-no-axes-column', to: '/workspace/reports' },
  { label: 'Account', icon: 'i-lucide-circle-user', to: '/account' },
]
</script>
