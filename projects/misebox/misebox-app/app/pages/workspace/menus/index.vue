<!-- projects/misebox/misebox-app/app/pages/workspace/menus/index.vue -->
<template>
  <UPageHeader title="Menus" />

  <UPageBody>
    <KitchenMenuCollection />
  </UPageBody>
</template>

<script setup lang="ts">
definePageMeta({
  navigation: { label: 'Menus', icon: 'i-lucide-book-open', order: 30 },
})
</script>
