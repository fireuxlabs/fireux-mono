<template>
  <WorkspaceItems :id="kitchenId" base-path="/workspace" />
</template>

<script setup lang="ts">
defineProps<{ kitchenId: string }>()
</script>
