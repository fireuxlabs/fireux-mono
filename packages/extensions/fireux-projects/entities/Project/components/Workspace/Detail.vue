<!-- packages/extensions/fireux-projects/entities/Project/components/Workspace/Detail.vue -->
<template>
  <WorkspaceDetail
    label="Project"
    :entity="project"
    :status="status"
    :refresh="refresh"
    :create="create"
    :update="update"
  >
    <template #title>
      <ProjectPill v-if="project" :project="project" />
    </template>
    <template #create="{ submit, loading }">
      <ProjectWorkspaceCreate :loading="loading" @submit="submit" />
    </template>
  </WorkspaceDetail>
</template>

<script setup lang="ts">
const { project, status, refresh, create, update } = useProjectWorkspace()
</script>
