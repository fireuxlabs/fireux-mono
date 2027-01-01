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
