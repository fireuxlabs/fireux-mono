<!-- projects/misebox/misebox-app/app/pages/kitchens/[id]/menus/index.vue -->
<template>
  <KitchenMenuCollection :id="id" :base-path="route.path" />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace', kitchenFromRoute: true })
const route = useRoute()
const id = useWorkspaceKitchenId(route)
</script>
