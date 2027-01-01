<!-- packages/extensions/fireux-projects/entities/Project/components/Workspace/Detail.vue -->
<template>
  <WorkspaceIdentityDetail
    label="Project"
    :logo-path="project && `/api/project/${encodeURIComponent(project.id)}/logo`"
    :entity="project"
    :fields="fields"
    :status="status"
    :refresh="refresh"
    :create="create"
    :update="update"
  >
    <template #title>
      <ProjectPill v-if="project" :project="project" />
    </template>
  </WorkspaceIdentityDetail>
</template>

<script setup lang="ts">
const { entity: project, fields, status, refresh, create, update } = inject<ReturnType<typeof useWorkspaceIdentity>>('workspaceIdentity')!
</script>
