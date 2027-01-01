<!-- packages/extensions/fireux-workspace/app/components/Workspace/Settings.vue -->
<template>
  <section class="workspace-column">
    <UPageHeader class="record-heading" title="Settings" />
    <UProgress v-if="user === undefined || (user && status === 'pending')" aria-label="Loading Workspace" />
    <UAlert v-else-if="error" color="error" title="Could not open your Workspace.">
      <template #actions><UButton label="Try again" color="neutral" @click="refresh()" /></template>
    </UAlert>
    <template v-else-if="user && entityId" :key="`${user.uid}:${workspace}:${entityId}`">
      <UCard class="record-card">
        <WorkspaceCurrency :entity-id="entityId" />
      </UCard>
      <WorkspaceRegional v-if="entity?.id === entityId" :entity="entity" :update="update" />
      <UAlert v-else-if="recordStatus === 'error'" color="error" title="Could not load regional settings.">
        <template #actions><UButton label="Try again" color="neutral" @click="refreshRecord()" /></template>
      </UAlert>
      <UProgress v-else aria-label="Loading regional settings" />
      <slot />
    </template>
    <UButton v-else-if="user" to="/workspace/identity" color="neutral" label="Open Identity" />
    <UButton v-else to="/account" color="neutral" label="Sign in" />
  </section>
</template>

<script setup lang="ts">
const { user } = useAuth()
const { entity, update, status: recordStatus, refresh: refreshRecord } = inject<ReturnType<typeof useWorkspaceIdentity>>('workspaceIdentity')!
const { entityId, workspace, status, error, refresh } = useWorkspace()
</script>
