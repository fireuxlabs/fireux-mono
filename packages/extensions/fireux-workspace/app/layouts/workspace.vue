<!-- packages/extensions/fireux-workspace/app/layouts/workspace.vue -->
<template>
  <UDashboardGroup>
    <WorkspaceDashboardSidebar :navigation="navigation" />
    <WorkspaceDashboardPanel :title="title">
      <slot />
    </WorkspaceDashboardPanel>
  </UDashboardGroup>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

defineProps<{ title?: string; navigation?: NavigationMenuItem[] }>()

provideWorkspace()
</script>
