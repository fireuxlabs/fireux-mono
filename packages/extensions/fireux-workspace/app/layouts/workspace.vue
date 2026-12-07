<!-- packages/extensions/fireux-workspace/app/layouts/workspace.vue -->
<template>
  <LayoutsWorkspace
    :key="layoutKey"
    :entity="entity"
    :context="context"
    :entity-id="entityId"
    :persistent="persistent"
  >
    <template v-if="$slots.navigation" #navigation><slot name="navigation" /></template>
    <template v-if="$slots.actions" #actions><slot name="actions" /></template>
    <slot />
  </LayoutsWorkspace>
</template>

<script setup lang="ts">
import type { WorkspaceContext } from '../components/Layouts/Workspace/index.vue'

const props = defineProps<{
  entity?: { name: string }
  persistent?: boolean
  context?: WorkspaceContext
}>()
const accountId = props.context ? useAuth()?.accountId : undefined
const entityId = props.context?.useSelection()
const route = useRouter().currentRoute
const layoutKey = computed(() => props.context
  ? JSON.stringify([accountId?.value, entityId?.value, route.value.matched[0]?.path])
  : undefined)
</script>
