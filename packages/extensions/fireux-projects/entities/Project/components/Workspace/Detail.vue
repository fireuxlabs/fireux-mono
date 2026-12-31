<!-- packages/extensions/fireux-projects/entities/Project/components/Workspace/Detail.vue -->
<template>
  <WorkspaceDetail
    label="Project"
    :logo-path="project && `/api/project/${encodeURIComponent(project.id)}/logo`"
    :entity="project"
    :status="status"
    :refresh="refresh"
    :create="create"
    :update="update"
  >
    <template #title>
      <ProjectPill v-if="project" :project="project" />
    </template>
  </WorkspaceDetail>
</template>

<script setup lang="ts">
const { project, status, refresh, create, update } = useProjectWorkspace()
</script>
