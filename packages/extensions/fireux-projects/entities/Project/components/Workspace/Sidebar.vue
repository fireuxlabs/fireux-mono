<!-- packages/extensions/fireux-projects/entities/Project/components/Workspace/Sidebar.vue -->
<template>
  <WorkspaceSidebar :items="navigation">
    <template #footer><ProjectWorkspaceFooter /></template>
  </WorkspaceSidebar>
</template>

<script setup lang="ts">
import { WorkspaceSidebar } from '#components'

const navigation = [
  { label: 'Ecosystems', icon: 'i-lucide-network', to: '/workspace/ecosystems' },
]
</script>
