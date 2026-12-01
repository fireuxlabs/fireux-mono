<template>
  <UPage>
    <UPageBody>
      <UBreadcrumb :items="[{ label: 'Items', to: `/kitchens/${encodeURIComponent(id)}/items` }, { label: 'Detail' }]" />
      <ItemWorkspaceDetail :kitchen-id="id" :item-id="itemId" />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ key: route => route.path })

const route = useRoute()
const id = String(route.params.id)
const itemId = String(route.params.itemId)
</script>
