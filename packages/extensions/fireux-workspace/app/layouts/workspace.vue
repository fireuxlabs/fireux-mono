<!-- packages/extensions/fireux-workspace/app/layouts/workspace.vue -->
<template>
  <UDashboardGroup>
    <WorkspaceDashboardSidebar />

    <UDashboardPanel>
      <template #body>
        <main>{{ message }}</main>
      </template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>

<script setup lang="ts">
import WorkspaceDashboardSidebar from '../components/Workspace/WorkspaceDashboardSidebar.vue'
import { useWorkspace } from '../composables/useWorkspace'

const { useEntityWorkspace = useWorkspace } = defineProps<{ useEntityWorkspace?: () => string }>()
const message = useEntityWorkspace()
</script>
