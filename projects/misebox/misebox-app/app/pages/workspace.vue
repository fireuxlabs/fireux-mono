<!-- projects/misebox/misebox-app/app/pages/workspace.vue -->
<template>
  <h1>{{ greeting }}</h1>
</template>

<script setup lang="ts">
const { greeting } = useKitchenWorkspace()

definePageMeta({
  alias: '/',
  layout: 'workspace',
})
</script>
