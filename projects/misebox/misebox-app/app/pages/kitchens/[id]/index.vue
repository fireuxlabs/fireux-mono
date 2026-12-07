<!-- projects/misebox/misebox-app/app/pages/kitchens/[id]/index.vue -->
<template>
  <KitchenDetail :id="id" />
</template>

<script setup lang="ts">
const param = useRoute().params.id
const id = typeof param === 'string' ? param : undefined
</script>
