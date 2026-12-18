<!-- projects/misebox/misebox-app/app/pages/workspace/items/[itemId].vue -->
<template>
  <KitchenItemDetail :item-id="itemId" />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace', requiresKitchen: true })
const route = useRoute()
const itemId = computed(() => typeof route.params.itemId === 'string' ? route.params.itemId : undefined)
</script>
