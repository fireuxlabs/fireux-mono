<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/WorkspaceRecovery.vue -->
<template>
  <ClientOnly>
    <UProgress v-if="!ready || (uid && !membership && !error)" />
    <UAlert v-else-if="error && !missing" color="error" title="Could not load your Kitchen." />
    <UEmpty v-else title="Open your Kitchen first">
      <template #actions><UButton to="/workspace" label="Open Kitchen" /></template>
    </UEmpty>
  </ClientOnly>
</template>

<script setup lang="ts">
const { auth: { uid, ready }, appUserDetail: { data: membership, error, missing } } = useWorkspace()
</script>
