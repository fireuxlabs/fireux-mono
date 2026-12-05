<!-- projects/misebox/misebox-app/app/pages/kitchens/[id]/index.vue -->
<template>
  <KitchenDetail :id="id" />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace', kitchenFromRoute: true })
const id = useWorkspaceKitchenId()
</script>
