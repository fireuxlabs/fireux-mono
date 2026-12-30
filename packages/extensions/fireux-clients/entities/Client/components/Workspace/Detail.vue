<!-- packages/extensions/fireux-clients/entities/Client/components/Workspace/Detail.vue -->
<template>
  <WorkspaceDetail
    label="Client"
    :entity="client"
    :status="status"
    :refresh="refresh"
    :create="create"
    :update="update"
  >
    <template #title>
      <ClientPill v-if="client" :client="client" />
    </template>
    <template #create="{ submit, loading }">
      <ClientWorkspaceCreate :loading="loading" @submit="submit" />
    </template>
  </WorkspaceDetail>
</template>

<script setup lang="ts">
const { client, status, refresh, create, update } = useClientWorkspace()
</script>
