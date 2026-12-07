<!-- projects/misebox/misebox-app/app/pages/workspace/index.vue -->
<template>
  <KitchenDetail :id="id" />
</template>

<script setup lang="ts">
const id = useWorkspace().id.value
</script>
