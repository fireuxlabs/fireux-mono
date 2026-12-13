<!-- projects/fireux/fireux-app/app/components/Project/WorkspaceDetail.vue -->
<template>
  <ProjectDetailCard v-if="project" :project="project" />
</template>

<script setup lang="ts">
const { project: { data: project } } = useProjectWorkspace()
</script>
