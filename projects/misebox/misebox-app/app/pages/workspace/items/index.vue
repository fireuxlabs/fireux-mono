<!-- projects/misebox/misebox-app/app/pages/workspace/items/index.vue -->
<template>
  <WorkspaceKitchen>
    <KitchenItemCollection base="/workspace/items" />
  </WorkspaceKitchen>
</template>

<script setup lang="ts">
definePageMeta({
  navigation: { label: 'Items', icon: 'i-lucide-list', order: 40, group: 'Menus' },
})
</script>
