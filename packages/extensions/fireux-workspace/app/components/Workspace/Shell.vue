<!-- packages/extensions/fireux-workspace/app/components/Workspace/Shell.vue -->
<template>
  <UDashboardGroup>
    <WorkspaceSidebar :items="items">
      <slot name="entity" />
    </WorkspaceSidebar>

    <UDashboardPanel>
      <template #header>
        <UDashboardNavbar title="Workspace" />
      </template>

      <template #body>
        <main>
          <slot />
        </main>
      </template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

defineProps<{ items?: NavigationMenuItem[] }>()
</script>
