<!-- packages/ecosystem/fireux-misebox/app/Workspace/components/Presentation.vue -->
<template>
  <WorkspaceShell class="workspace-layout presentation" :identity="identity" :links="links">
    <slot />
  </WorkspaceShell>
</template>

<script setup lang="ts">
import { WorkspaceShell } from '#components'

type ShellProps = InstanceType<typeof WorkspaceShell>['$props']
defineProps<{
  identity: NonNullable<ShellProps['identity']>
  links: NonNullable<ShellProps['links']>
}>()
</script>

<style scoped>
.presentation {
  position: relative;
  contain: paint;
  block-size: 48rem;
  zoom: .75;
  border: 1px solid var(--ui-border);
  border-radius: calc(3 * var(--ui-radius));
}

.presentation > :deep([data-slot="root"]) {
  min-block-size: 0;
}

.presentation :deep([role="dialog"][data-state="open"]) {
  z-index: 1;
  pointer-events: auto;
}
</style>
