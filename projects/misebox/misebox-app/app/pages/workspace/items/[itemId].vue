<!-- projects/misebox/misebox-app/app/pages/workspace/items/[itemId].vue -->
<template>
  <UPage>
    <UButton to="/workspace/items" label="All Items" variant="link" icon="i-lucide-arrow-left" />
    <KitchenItemDetail :item-id="itemId" />
  </UPage>
</template>

<script setup lang="ts">
const route = useRoute()
const itemId = computed(() => typeof route.params.itemId === 'string' ? route.params.itemId : undefined)
</script>
