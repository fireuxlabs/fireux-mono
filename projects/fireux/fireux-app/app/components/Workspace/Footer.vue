<!-- projects/fireux/fireux-app/app/components/Workspace/Footer.vue -->
<template>
  <ProjectPill v-if="project" :project="project" to="/workspace" />
  <UserPill />
</template>

<script setup lang="ts">
const { project } = useProjectWorkspace()
</script>
