<!-- projects/misebox/baeren-ringgenberg/native/app/pages/kitchens/[id].vue -->
<template>
  <div>
    <nav aria-label="Workspace navigation">
      <UButton to="/kitchens" label="My kitchens" color="neutral" variant="outline" />
    </nav>
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'workspace',
  workspaceGreeting: useKitchenWorkspace().greeting,
})
</script>
