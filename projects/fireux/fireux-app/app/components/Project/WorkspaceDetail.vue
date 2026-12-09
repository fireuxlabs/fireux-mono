<!-- projects/fireux/fireux-app/app/components/Project/WorkspaceDetail.vue -->
<template>
  <template v-if="project">
    <Teleport to="#workspace-entity-name">
      {{ project.name }}
    </Teleport>
    <ProjectDetailCard :project="project" />
  </template>
</template>

<script setup lang="ts">
const props = defineProps<{ id: string }>()
const { project: { detail: { data: project } } } = useProjectWorkspace(props.id)
</script>
