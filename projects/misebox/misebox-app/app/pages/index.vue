<!-- projects/misebox/misebox-app/app/pages/index.vue -->
<template>
  <ClientOnly>
    <KitchenWorkspace />
  </ClientOnly>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })
</script>
