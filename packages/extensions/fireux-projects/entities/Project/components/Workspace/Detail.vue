<!-- packages/extensions/fireux-projects/entities/Project/components/Workspace/Detail.vue -->
<template>
  <WorkspaceDetail label="Project" :entity="project" :status="status" :refresh="refresh" />
</template>

<script setup lang="ts">
const { project, status, refresh } = useProjectWorkspace()
</script>
