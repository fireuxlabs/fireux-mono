<template>
  <ProjectDetail :id="id" :key="id" />
</template>

<script setup lang="ts">
const route = useRoute()
const id = computed(() => String(route.params.id))
</script>
