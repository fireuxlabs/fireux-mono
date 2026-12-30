<!-- projects/misebox/misebox-app/app/pages/workspace/menus/index.vue -->
<template>
  <WorkspaceKitchen v-slot="{ kitchenId }">
    <UPageHeader title="Menus" />
    <KitchenMenuCollection :kitchen-id="kitchenId" />
  </WorkspaceKitchen>
</template>

<script setup lang="ts">
definePageMeta({
  navigation: { label: 'Menus', icon: 'i-lucide-book-open', order: 30, group: 'Menus' },
})
</script>
