<!-- projects/misebox/misebox-app/app/pages/workspace/items/[itemId].vue -->
<template>
  <KitchenItemDetail :item-id="itemId" />
</template>

<script setup lang="ts">
definePageMeta({ props: true })
defineProps<{ itemId: string }>()
</script>
