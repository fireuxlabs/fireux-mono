<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/Workspace/Detail.vue -->
<template>
  <WorkspaceDetail
    label="Kitchen"
    :entity="kitchen"
    :status="status"
    :refresh="refresh"
    :create="create"
    :update="update"
  >
    <template #title>
      <KitchenPill v-if="kitchen" :kitchen="kitchen" />
    </template>
    <template #create="{ submit, loading }">
      <KitchenWorkspaceCreate :loading="loading" @submit="submit" />
    </template>
  </WorkspaceDetail>
</template>

<script setup lang="ts">
const { kitchen, status, refresh, create, update } = useKitchenWorkspace()
</script>
