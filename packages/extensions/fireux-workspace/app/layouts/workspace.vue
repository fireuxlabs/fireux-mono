<!-- packages/extensions/fireux-workspace/app/layouts/workspace.vue -->
<template>
  <LayoutsWorkspace
    :key="layoutKey"
    :entity="entity"
    :acquire="acquire"
    :entity-id="entityId"
    :persistent="persistent"
  >
    <template v-if="$slots.navigation" #navigation><slot name="navigation" /></template>
    <template v-if="$slots.actions" #actions><slot name="actions" /></template>
    <slot />
  </LayoutsWorkspace>
</template>

<script setup lang="ts">
import type { WorkspaceContent } from '../composables/useWorkspace'

const props = withDefaults(defineProps<{
  entity?: { name: string }
  persistent?: boolean
  acquire?: (id?: string) => WorkspaceContent
  selectionKey?: string
  requiresEntity?: boolean
  entityFromRoute?: boolean
}>(), { requiresEntity: true })
const { id: entityId, layoutKey } = useWorkspace(props.selectionKey ? {
  selectionKey: props.selectionKey,
  requiresEntity: () => props.requiresEntity,
  entityFromRoute: () => props.entityFromRoute ?? false,
} : undefined)
</script>
