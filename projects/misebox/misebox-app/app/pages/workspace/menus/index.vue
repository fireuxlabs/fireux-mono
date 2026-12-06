<!-- projects/misebox/misebox-app/app/pages/workspace/menus/index.vue -->
<template>
  <KitchenMenuCollection :id="id" :base-path="route.path" />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })
const route = useRoute()
const id = useWorkspaceKitchenId(route)
</script>
