<!-- projects/misebox/misebox-app/app/pages/workspace/menus/items/[itemId].vue -->
<template>
  <UPage>
    <UButton to="/workspace/menus/items" label="All Items" variant="link" icon="i-lucide-arrow-left" />
    <UAlert v-if="error" color="error" title="Could not load Kitchen Item" />
    <template v-else-if="item">
      <KitchenItemDetail :item="item" />
      <KitchenItemForm :key="scopeKey" :item="item" label="Save Item" :submit="update" />
    </template>
    <USkeleton v-else />
  </UPage>
</template>

<script setup lang="ts">
const route = useRoute()
const itemId = computed(() => typeof route.params.itemId === 'string' ? route.params.itemId : undefined)
const { kitchenId } = useKitchenWorkspace()
const { data: item, error, scopeKey, update } = useKitchenItemDetail(kitchenId, itemId)
</script>
