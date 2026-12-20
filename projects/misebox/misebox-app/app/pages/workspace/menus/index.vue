<!-- projects/misebox/misebox-app/app/pages/workspace/menus/index.vue -->
<template>
  <UPageHeader title="Menus" />

  <UPageBody>
    <KitchenMenuCollection />
  </UPageBody>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace', requiresKitchen: true })
</script>
