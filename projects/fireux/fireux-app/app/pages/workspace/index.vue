<!-- projects/fireux/fireux-app/app/pages/workspace/index.vue -->
<template>
  <ProjectWorkspaceDetail initial-name="My Project" />
</template>

<script setup lang="ts">
definePageMeta({
  navigation: { label: 'Project', icon: 'i-lucide-folder', order: 1, entry: true },
})
</script>
