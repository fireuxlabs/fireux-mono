<!-- packages/extensions/fireux-workspace/app/pages/workspace/tasks/index.vue -->
<template>
  <WorkspaceRecords v-slot="{ parent, home }">
    <TaskCollection :parent="parent" :task-to="id => `${home}/tasks/${encodeURIComponent(id)}`" />
  </WorkspaceRecords>
</template>

<script setup lang="ts">
definePageMeta({
  navigation: { label: 'Tasks', icon: 'i-lucide-list-checks', order: 30 },
})
</script>
