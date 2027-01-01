<!-- packages/extensions/fireux-workspace/app/layouts/workspace.vue -->
<template>
  <WorkspaceShell :identity="identity">
    <template #account><UserPill /></template>
    <slot />
  </WorkspaceShell>
</template>

<script setup lang="ts">
const context = useWorkspaceIdentity()
const { identity } = context
provide('workspaceIdentity', context)
useHead({ bodyAttrs: { class: 'workspace-layout' } })
</script>

<style>
.workspace-column {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: calc(6 * var(--spacing));
  max-inline-size: 42rem;
  margin-inline: auto;
  overflow-wrap: anywhere;
}
</style>
