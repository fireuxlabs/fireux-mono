<!-- projects/misebox/misebox-app/app/pages/workspace/index.vue -->
<template>
  <KitchenDetail :id="id" />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })
const id = useWorkspaceKitchenId()
</script>
