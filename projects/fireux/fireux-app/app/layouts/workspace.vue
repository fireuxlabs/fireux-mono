<!-- projects/fireux/fireux-app/app/layouts/workspace.vue -->
<template>
  <WorkspaceDashboard>
    <template #navigation>
      <UNavigationMenu :items="navigation" orientation="vertical" aria-label="Project" />
    </template>
    <slot />
  </WorkspaceDashboard>
</template>

<script setup lang="ts">
const navigation = [
  { label: 'Ecosystems', icon: 'i-lucide-network', to: '/workspace/ecosystems' },
]
</script>
