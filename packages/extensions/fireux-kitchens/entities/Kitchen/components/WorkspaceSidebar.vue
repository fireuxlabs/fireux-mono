<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/WorkspaceSidebar.vue -->
<template>
  <UDashboardSidebar class="workspace-sidebar">
    <template #header>
      <NuxtLink to="/workspace"><AppWordmark /></NuxtLink>
    </template>
    <UNavigationMenu :items="navigation" orientation="vertical" aria-label="Workspace" />
    <UNavigationMenu :items="settings" orientation="vertical" aria-label="Settings" />
  </UDashboardSidebar>
</template>

<script setup lang="ts">
useHead({ bodyAttrs: { class: 'misebox-workspace' } })
const route = useRoute()
const navigation = computed(() => [
  { label: 'Overview', icon: 'i-lucide-layout-dashboard', to: '/workspace/overview' },
  { label: 'Identity & Brand', icon: 'i-lucide-badge', to: '/workspace/identity' },
  { label: 'Team', icon: 'i-lucide-users', to: '/workspace/team' },
  {
    label: 'Menus',
    icon: 'i-lucide-book-open',
    to: '/workspace/menus',
    active: route.path === '/workspace/menus' || route.path.startsWith('/workspace/menus/'),
    defaultOpen: true,
    children: [{
      label: 'Items',
      icon: 'i-lucide-list',
      to: '/workspace/items',
      active: route.path === '/workspace/items' || route.path.startsWith('/workspace/items/'),
    }],
  },
  { label: 'Bookings', icon: 'i-lucide-calendar-days', to: '/workspace/bookings' },
  { label: 'Prep', icon: 'i-lucide-chef-hat', to: '/workspace/prep-and-production' },
  { label: 'Purchasing', icon: 'i-lucide-package', to: '/workspace/stock-and-purchasing' },
  { label: 'Food Safety', icon: 'i-lucide-shield-check', to: '/workspace/food-safety' },
  { label: 'Equipment', icon: 'i-lucide-wrench', to: '/workspace/equipment' },
  { label: 'Finance', icon: 'i-lucide-wallet', to: '/workspace/finance' },
  { label: 'Reports', icon: 'i-lucide-chart-no-axes-column', to: '/workspace/reports' },
])

const settings = [
  { label: 'Settings', icon: 'i-lucide-settings', to: '/workspace/settings' },
]
</script>
