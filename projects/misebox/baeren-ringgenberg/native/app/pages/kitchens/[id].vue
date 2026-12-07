<!-- projects/misebox/baeren-ringgenberg/native/app/pages/kitchens/[id].vue -->
<template>
  <div>
    <h1>{{ greeting }}</h1>
    <nav aria-label="Workspace navigation">
      <UButton to="/kitchens" label="My kitchens" color="neutral" variant="outline" />
    </nav>
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })

const { greeting } = useKitchenWorkspace()
</script>
