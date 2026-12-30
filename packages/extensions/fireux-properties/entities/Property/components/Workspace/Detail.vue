<!-- packages/extensions/fireux-properties/entities/Property/components/Workspace/Detail.vue -->
<template>
  <WorkspaceDetail label="Property" :entity="property" :status="status" :refresh="refresh" />
</template>

<script setup lang="ts">
const { property, status, refresh } = usePropertyWorkspace()
</script>
