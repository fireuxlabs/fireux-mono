<!-- projects/misebox/misebox-app/app/pages/workspace/items/index.vue -->
<template>
  <WorkspaceKitchen v-slot="{ kitchenId }">
    <KitchenItemWorkspaceCollection
      :kitchen-id="kitchenId"
      :item-to="id => `/workspace/items/${encodeURIComponent(id)}`"
    />
  </WorkspaceKitchen>
</template>

<script setup lang="ts">
definePageMeta({
  navigation: { label: 'Items', icon: 'i-lucide-list', order: 40, group: 'Menus' },
})
</script>
