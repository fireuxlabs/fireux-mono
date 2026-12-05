<!-- projects/misebox/misebox-app/app/pages/workspace/services.vue -->
<template>
  <ServiceCollection :id="id" />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })
const id = useWorkspaceKitchenId()
</script>
