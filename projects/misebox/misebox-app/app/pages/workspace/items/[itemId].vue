<!-- projects/misebox/misebox-app/app/pages/workspace/items/[itemId].vue -->
<template>
  <WorkspaceItemDetail :kitchen-id="kitchenId" :item-id="itemId" />
</template>

<script setup lang="ts">
import WorkspaceItemDetail from '~/Kitchen/components/Workspace/ItemDetail.vue'

definePageMeta({ layout: 'workspace', key: route => route.path })
const route = useRoute()
const kitchenId = useWorkspaceKitchenId(route)
const itemId = typeof route.params.itemId === 'string' ? route.params.itemId : undefined
</script>
