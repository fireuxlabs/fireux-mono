<!-- packages/extensions/fireux-workspace/app/components/Workspace/Sidebar.vue -->
<template>
  <UDashboardSidebar>
    <template #header>
      <NuxtLink to="/workspace"><AppWordmark /></NuxtLink>
    </template>
    <UNavigationMenu :items="[overview, ...items]" orientation="vertical" aria-label="Workspace" />
    <slot />
    <template #footer>
      <footer>
        <slot name="footer" />
        <UserMenu />
      </footer>
    </template>
  </UDashboardSidebar>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

defineProps<{ items: NavigationMenuItem[] }>()
const overview = { label: 'Overview', icon: 'i-lucide-layout-dashboard', to: '/workspace/overview' }
</script>
