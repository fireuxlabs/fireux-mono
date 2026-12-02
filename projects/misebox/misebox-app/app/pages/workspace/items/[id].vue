<template>
  <WorkspaceItem :id="kitchenId" base-path="/workspace" :item-id="String(useRoute().params.id)" />
</template>

<script setup lang="ts">
defineProps<{ kitchenId: string }>()
</script>
