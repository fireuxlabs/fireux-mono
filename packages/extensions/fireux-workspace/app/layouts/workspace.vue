<!-- packages/extensions/fireux-workspace/app/layouts/workspace.vue -->
<template>
  <WorkspaceShell>
    <slot />
  </WorkspaceShell>
</template>

<script setup lang="ts">
provideWorkspace()
</script>
