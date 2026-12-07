<!-- projects/misebox/misebox-app/app/pages/kitchens/[id]/index.vue -->
<template>
  <KitchenDetail :id="id" />
</template>

<script setup lang="ts">
const id = useWorkspace().id.value
</script>
