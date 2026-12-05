<!-- projects/misebox/misebox-app/app/pages/kitchens/[id]/menus.vue -->
<template>
  <KitchenMenuCollection :id="id" />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace', kitchenFromRoute: true })
const id = useWorkspaceKitchenId()
</script>
