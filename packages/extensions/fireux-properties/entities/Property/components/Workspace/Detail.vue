<!-- packages/extensions/fireux-properties/entities/Property/components/Workspace/Detail.vue -->
<template>
  <WorkspaceDetail label="Property" :entity="property" :status="status" :refresh="refresh" :create="create" :update="update" />
</template>

<script setup lang="ts">
const { property, status, refresh, create, update } = usePropertyWorkspace()
</script>
