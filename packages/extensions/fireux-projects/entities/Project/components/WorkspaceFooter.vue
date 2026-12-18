<!-- packages/extensions/fireux-projects/entities/Project/components/WorkspaceFooter.vue -->
<template>
  <footer>
    <UButton
      v-if="project"
      :label="project.name"
      icon="i-lucide-house"
      to="/workspace"
      color="neutral"
      variant="ghost"
    />
    <UserMenu />
  </footer>
</template>

<script setup lang="ts">
const { projectDetail: { data: project } } = useProjectWorkspace()
</script>
