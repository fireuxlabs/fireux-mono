<!-- projects/misebox/misebox-app/app/components/Kitchen/WorkspaceDetail.vue -->
<template>
  <UPageHeader v-if="kitchen" :title="kitchen.name" :description="kitchen.description" />
  <UAlert v-else-if="error" color="error" title="Could not load the Kitchen." />
  <UProgress v-else />
</template>

<script setup lang="ts">
const { kitchenDetail: { data: kitchen }, error } = useKitchenWorkspace()
</script>
