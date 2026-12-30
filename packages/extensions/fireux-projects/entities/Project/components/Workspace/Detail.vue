<!-- packages/extensions/fireux-projects/entities/Project/components/Workspace/Detail.vue -->
<template>
  <WorkspaceDetail label="Project" :entity="project" :status="status" :refresh="refresh" :create="create" :update="update" />
</template>

<script setup lang="ts">
const { project, status, refresh, create, update } = useProjectWorkspace()
</script>
