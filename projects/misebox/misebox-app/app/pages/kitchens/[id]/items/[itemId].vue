<template>
  <UContainer class="item-detail-page">
    <UPageBody>
      <UBreadcrumb :items="[{ label: 'Items', to: `/kitchens/${encodeURIComponent(id)}/items` }, { label: 'Detail' }]" />
      <ItemWorkspaceDetail :kitchen-id="id" :item-id="itemId" />
    </UPageBody>
  </UContainer>
</template>

<script setup lang="ts">
definePageMeta({ key: route => route.path })

const route = useRoute()
const id = String(route.params.id)
const itemId = String(route.params.itemId)
</script>

<style scoped>
.item-detail-page {
  --ui-container: 70rem;
}
</style>
