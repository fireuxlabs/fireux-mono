<template>
  <UContainer class="item-detail-page">
    <UPageBody>
      <UBreadcrumb :items="[{ label: 'Items', to: `${basePath}/items` }, { label: 'Detail' }]" />
      <ItemWorkspaceDetail :kitchen-id="id" :item-id="itemId" />
    </UPageBody>
  </UContainer>
</template>

<script setup lang="ts">
defineProps<{ id: string; basePath: string; itemId: string }>()
</script>

<style scoped>
.item-detail-page {
  --ui-container: 70rem;
}
</style>
