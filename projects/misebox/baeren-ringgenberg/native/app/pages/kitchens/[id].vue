<!-- projects/misebox/baeren-ringgenberg/native/app/pages/kitchens/[id].vue -->
<template>
  <KitchenDetail :id="id" :key="id" />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })
const route = useRoute()
const id = computed(() => String(route.params.id))
</script>
