<!-- projects/misebox/misebox-app/app/pages/workspace/menus.vue -->
<template>
  <KitchenMenuCollection :id="id" />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })
const id = useWorkspaceKitchenId()
</script>
