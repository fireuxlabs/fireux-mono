<!-- packages/extensions/fireux-clients/entities/Client/components/Workspace/Detail.vue -->
<template>
  <WorkspaceDetail
    label="Client"
    :logo-path="client && `/api/client/${encodeURIComponent(client.id)}/logo`"
    :entity="client"
    :status="status"
    :refresh="refresh"
    :create="create"
    :update="update"
  >
    <template #title>
      <ClientPill v-if="client" :client="client" />
    </template>
  </WorkspaceDetail>
</template>

<script setup lang="ts">
const { client, status, refresh, create, update } = useClientWorkspace()
</script>
