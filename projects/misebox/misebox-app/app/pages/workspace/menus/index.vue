<!-- projects/misebox/misebox-app/app/pages/workspace/menus/index.vue -->
<template>
  <WorkspaceKitchen>
    <div class="workspace-page">
      <header class="workspace-heading">
        <h1 class="title">Menus</h1>
        <KitchenMenuCreate :destination="workspaceMenuLink" />
      </header>
      <KitchenMenuCollection :destination="workspaceMenuLink" />
    </div>
  </WorkspaceKitchen>
</template>

<script setup lang="ts">
definePageMeta({
  navigation: { label: 'Menus', icon: 'i-lucide-book-open', order: 30, group: 'Menus' },
})
</script>
