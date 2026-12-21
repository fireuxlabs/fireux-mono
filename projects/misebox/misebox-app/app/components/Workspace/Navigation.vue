<!-- projects/misebox/misebox-app/app/components/Workspace/Navigation.vue -->
<template>
  <UNavigationMenu :items="[overview, ...navigation]" orientation="vertical" aria-label="Workspace" />
  <UNavigationMenu :items="settings" orientation="vertical" aria-label="Settings" />
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

defineProps<{ overview: NavigationMenuItem }>()

useHead({ bodyAttrs: { class: 'misebox-workspace' } })

const route = useRoute()
const navigation = computed(() => [
  { label: 'Identity & Brand', icon: 'i-lucide-badge', to: '/workspace/identity' },
  { label: 'Team', icon: 'i-lucide-users', to: '/workspace/team' },
  {
    label: 'Menus',
    icon: 'i-lucide-book-open',
    to: '/workspace/menus',
    active: route.params.menuId ? true : undefined,
    defaultOpen: true,
    children: [{
      label: 'Items',
      icon: 'i-lucide-list',
      to: '/workspace/items',
      active: route.params.itemId ? true : undefined,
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
