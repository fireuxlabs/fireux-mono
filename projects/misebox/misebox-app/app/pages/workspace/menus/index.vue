<!-- projects/misebox/misebox-app/app/pages/workspace/menus/index.vue -->
<template>
  <WorkspaceKitchen v-slot="{ kitchenId, workspaceTo }">
    <KitchenMenuWorkspaceCollection
      :kitchen-id="kitchenId"
      :menu-to="id => workspaceTo(workspaceMenuLink(id))"
    />
  </WorkspaceKitchen>
</template>

<script setup lang="ts">
definePageMeta({
  navigation: { label: 'Menus', icon: 'i-lucide-book-open', order: 30, group: 'Menus' },
})
</script>
