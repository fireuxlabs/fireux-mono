<!-- projects/misebox/misebox-app/app/pages/workspace/menus/items/[itemId].vue -->
<template>
  <UPage>
    <UAlert v-if="error" color="error" title="Could not load Kitchen Item" />
    <KitchenItemDetail
      v-else
      :key="scopeKey"
      :item="item"
      :editing-available="editingAvailable"
      :saving="saving"
      :save-changes="saveChanges"
    />
    <KitchenItemKitchen />
    <KitchenItemMenus />
    <KitchenItemServices />
    <KitchenItemPrep />
    <KitchenItemTeam />
    <KitchenItemHaccp />
    <KitchenItemNotifications />
  </UPage>
</template>

<script setup lang="ts">
const route = useRoute()
const itemId = computed(() => typeof route.params.itemId === 'string' ? route.params.itemId : undefined)
const { data: item, error, editingAvailable, scopeKey, saving, saveChanges } = useKitchenItemWorkspace().detail(itemId)
</script>
