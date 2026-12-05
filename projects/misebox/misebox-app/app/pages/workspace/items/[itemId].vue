<!-- projects/misebox/misebox-app/app/pages/workspace/items/[itemId].vue -->
<template>
  <KitchenItemDetail
    :item="data?.item"
    :editable="data?.source === 'items' && kitchen?.editingAvailable === true"
    :update="update"
  />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace', key: route => route.path })
const route = useRoute()
const { kitchen: { data: kitchen }, capabilities } = useKitchenWorkspace(useWorkspaceKitchenId(route))
const { itemId } = route.params
const { data, update } = capabilities.items.detail(typeof itemId === 'string' ? itemId : undefined)
</script>
