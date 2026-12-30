<!-- projects/misebox/misebox-app/app/pages/workspace/items/[itemId].vue -->
<template>
  <WorkspaceKitchen v-slot="{ kitchenId }">
    <KitchenItemDetail :kitchen-id="kitchenId" :id="itemId" />
  </WorkspaceKitchen>
</template>

<script setup lang="ts">
definePageMeta({ props: true })
defineProps<{ itemId: string }>()
</script>
