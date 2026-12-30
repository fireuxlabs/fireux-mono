<!-- projects/misebox/misebox-app/app/pages/workspace/identity.vue -->
<template>
  <WorkspaceKitchen>
    <KitchenWorkspaceDetail />
  </WorkspaceKitchen>
</template>

<script setup lang="ts">
definePageMeta({
  navigation: { label: 'Identity', icon: 'i-lucide-badge', order: 10 },
})
</script>
