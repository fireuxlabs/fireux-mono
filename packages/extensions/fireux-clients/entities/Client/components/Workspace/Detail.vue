<!-- packages/extensions/fireux-clients/entities/Client/components/Workspace/Detail.vue -->
<template>
  <WorkspaceDetail label="Client" :entity="client" :status="status" :refresh="refresh" />
</template>

<script setup lang="ts">
const { client, status, refresh } = useClientWorkspace()
</script>
