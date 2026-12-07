<!-- packages/extensions/fireux-workspace/app/layouts/workspace.vue -->
<template>
  <UDashboardGroup>
    <UDashboardSidebar>
      <template #header>
        <AppWordmark />
      </template>
    </UDashboardSidebar>

    <UDashboardPanel>
      <template #body>
        <main>{{ message }}</main>
      </template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>

<script setup lang="ts">
import { useWorkspace } from '../composables/useWorkspace'

const { useEntityWorkspace = useWorkspace } = defineProps<{ useEntityWorkspace?: () => string }>()
const message = useEntityWorkspace()
</script>
