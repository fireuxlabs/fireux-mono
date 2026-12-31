<!-- projects/misebox/misebox-app/app/components/Workspace/Kitchen.vue -->
<template>
  <UProgress v-if="status === 'pending'" aria-label="Loading Workspace" />
  <UAlert v-else-if="error" color="error" title="Could not open your Workspace.">
    <template #actions><UButton label="Try again" @click="refresh()" /></template>
  </UAlert>
  <slot
    v-else-if="entityId"
    :key="JSON.stringify([user?.uid, entityId])"
    :kitchen-id="entityId"
    :workspace-to="workspaceTo"
  />
  <UEmpty v-else title="No Kitchen selected">
    <template #actions>
      <UButton v-if="user" to="/workspace" label="Open Workspace" />
      <UButton v-else to="/account" label="Sign in" />
    </template>
  </UEmpty>
</template>

<script setup lang="ts">
const { user } = useAuth()
const { entityId, status, error, refresh, workspaceTo } = useWorkspace()
</script>
