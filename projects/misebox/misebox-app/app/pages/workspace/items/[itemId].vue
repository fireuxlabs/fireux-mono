<!-- projects/misebox/misebox-app/app/pages/workspace/items/[itemId].vue -->
<template>
  <WorkspaceKitchen>
    <KitchenItemDetail :item-id="itemId" back-to="/workspace/items" menus-to="/workspace/menus" />
  </WorkspaceKitchen>
</template>

<script setup lang="ts">
definePageMeta({ props: true })
defineProps<{ itemId: string }>()
</script>
