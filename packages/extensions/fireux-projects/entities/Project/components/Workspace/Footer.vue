<!-- packages/extensions/fireux-projects/entities/Project/components/Workspace/Footer.vue -->
<template>
  <UButton
    v-if="project"
    :label="project.name"
    icon="i-lucide-house"
    to="/workspace"
    color="neutral"
    variant="ghost"
  />
</template>

<script setup lang="ts">
const { project } = useProjectWorkspace()
</script>
