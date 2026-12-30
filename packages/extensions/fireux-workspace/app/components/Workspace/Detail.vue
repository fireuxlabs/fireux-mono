<!-- packages/extensions/fireux-workspace/app/components/Workspace/Detail.vue -->
<template>
  <UProgress v-if="user === undefined || (user && membership === 'pending')" aria-label="Loading Workspace" />
  <UEmpty v-else-if="!user" title="Sign in to open your Workspace">
    <template #actions><UButton to="/account" label="Account" /></template>
  </UEmpty>
  <UAlert v-else-if="membershipError || !current" color="error" title="Could not load your Workspace.">
    <template #actions><UButton label="Retry" @click="reload()" /></template>
  </UAlert>
  <UEmpty v-else-if="!entityId" :title="`No ${label} selected`" />
  <UProgress v-else-if="status === 'pending'" :aria-label="`Loading ${label}`" />
  <UAlert v-else-if="entityId && !entity" color="error" :title="`Could not load your ${label}.`">
    <template #actions><UButton label="Retry" @click="refresh()" /></template>
  </UAlert>
  <UPageHeader v-else-if="entity" :title="entity.name" :description="entity.description" />
</template>

<script setup lang="ts">
import type { WorkspaceEntity } from '../../../shared/entity'

const { label, entity, status, refresh } = defineProps<{
  label: string
  entity?: WorkspaceEntity
  status: string
  refresh: () => Promise<unknown>
}>()
const { user } = useAuth()
const { current, entityId, status: membership, error: membershipError, refresh: reload } = useWorkspace()
</script>
