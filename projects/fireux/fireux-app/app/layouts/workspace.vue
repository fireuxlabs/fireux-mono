<!-- projects/fireux/fireux-app/app/layouts/workspace.vue -->
<template>
  <WorkspaceShell :items="navigation">
    <template #entity>
      <UUser
        v-if="project.data.value"
        to="/workspace"
        :name="project.data.value.name"
        :avatar="{ icon: 'i-lucide-folder' }"
        size="sm"
      />
    </template>

    <slot />
  </WorkspaceShell>
</template>

<script setup lang="ts">
const workspace = provideWorkspace()
const { project, navigation } = provideProjectWorkspace(workspace)
</script>
