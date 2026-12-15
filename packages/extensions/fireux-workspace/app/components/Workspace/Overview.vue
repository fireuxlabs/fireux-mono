<!-- packages/extensions/fireux-workspace/app/components/Workspace/Overview.vue -->
<template>
  <UPage>
    <UPageHeader title="Overview" />
    <UPageBody>
      <UAlert v-if="error" color="error" title="Could not load your Workspaces." />
      <UProgress v-else-if="status === 'pending'" aria-label="Loading Workspaces" />
      <UEmpty v-else-if="!membership" title="Sign in to view your Workspaces" />
      <UEmpty v-else-if="!membership.myWorkspaces.length" title="No Workspaces yet" />
      <UPageList v-else divide>
        <UPageCard
          v-for="reference in membership.myWorkspaces"
          :key="`${reference.type}:${reference.id}`"
          :title="reference.type"
          :description="reference.id"
          variant="ghost"
        />
      </UPageList>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
const { appUserDetail } = useWorkspace()
const { data: membership, status, error } = appUserDetail
</script>
