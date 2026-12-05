<!-- projects/misebox/misebox-app/app/pages/kitchens/[id]/services.vue -->
<template>
  <ServiceCollection :id="id" />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace', kitchenFromRoute: true })
const id = useWorkspaceKitchenId()
</script>
