<!-- projects/misebox/misebox-app/app/pages/kitchens/[id].vue -->
<template>
  <div>
    <h1 v-if="route.meta.layout === 'workspace'">{{ greeting }}</h1>
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })

const route = useRoute()
const { greeting } = useKitchenWorkspace()
</script>
