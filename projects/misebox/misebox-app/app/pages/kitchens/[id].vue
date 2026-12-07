<!-- projects/misebox/misebox-app/app/pages/kitchens/[id].vue -->
<template>
  <NuxtPage />
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'workspace',
  workspaceGreeting: useKitchenWorkspace().greeting,
})
</script>
