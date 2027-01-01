<!-- packages/extensions/fireux-workspace/app/components/Workspace/Records.vue -->
<template>
  <UProgress v-if="user === undefined || status === 'pending'" aria-label="Loading Workspace" />
  <UAlert v-else-if="error" color="error" title="Could not open your Workspace.">
    <template #actions><UButton label="Try again" @click="refresh()" /></template>
  </UAlert>
  <UAlert v-else-if="parent && workspace === app.workspace && record.status.value === 'error'" color="error" title="Workspace unavailable">
    <template #actions><UButton label="Try again" @click="record.refresh()" /></template>
  </UAlert>
  <UProgress v-else-if="parent && workspace === app.workspace && record.entity.value?.id !== parent.id" aria-label="Loading Workspace" />
  <slot v-else-if="user && parent" :key="JSON.stringify([user.uid, parent.type, parent.id])" :parent="parent" :home="home" />
  <UEmpty v-else :title="`No ${workspace} selected`">
    <template #actions>
      <UButton v-if="user" :to="workspace === app.workspace ? '/workspace/identity' : home" label="Open workspace" />
      <UButton v-else to="/account" label="Sign in" />
    </template>
  </UEmpty>
</template>

<script setup lang="ts">
const { app } = useAppConfig()
const { user } = useAuth()
const record = inject<ReturnType<typeof useWorkspaceIdentity>>('workspaceIdentity')!
const { workspace, home, entityId, current, status, error, refresh } = useWorkspace()
const parent = computed(() => current.value?.myWorkspaces.find(
  ref => ref.type === workspace.value && ref.id === entityId.value,
))
</script>
