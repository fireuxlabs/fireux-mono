<!-- projects/misebox/misebox-app/app/pages/workspace/menus/items/[itemId].vue -->
<template>
  <UPage>
    <UAlert v-if="error" color="error" title="Could not load Kitchen Item" />
    <template v-else-if="item">
      <KitchenItemDetail :item="item" />
      <KitchenItemForm :key="scopeKey" :item="item" label="Save Item" :submit="update" />
    </template>
    <KitchenItemKitchen />
    <KitchenItemMenus />
    <KitchenItemPrep />
    <KitchenItemTeam />
    <KitchenItemHaccp />
    <KitchenItemNotifications />
  </UPage>
</template>

<script setup lang="ts">
const route = useRoute()
const itemId = computed(() => typeof route.params.itemId === 'string' ? route.params.itemId : undefined)
const { kitchenId } = useKitchenItemWorkspace()
const { data: item, error, scopeKey, update } = useKitchenItemDetail(kitchenId, itemId)
</script>
