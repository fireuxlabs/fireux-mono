<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/Workspace/Detail.vue -->
<template>
  <WorkspaceDetail label="Kitchen" :entity="kitchen" :status="status" :refresh="refresh" />
</template>

<script setup lang="ts">
const { kitchen, status, refresh } = useKitchenWorkspace()
</script>
