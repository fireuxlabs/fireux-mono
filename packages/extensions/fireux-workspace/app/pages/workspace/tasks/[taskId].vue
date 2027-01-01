<!-- packages/extensions/fireux-workspace/app/pages/workspace/tasks/[taskId].vue -->
<template>
  <WorkspaceRecords v-slot="{ parent, home }">
    <TaskDetail :key="taskId" :parent="parent" :id="taskId" :back-to="`${home}/tasks`" />
  </WorkspaceRecords>
</template>

<script setup lang="ts">
definePageMeta({ props: true })
defineProps<{ taskId: string }>()
</script>
