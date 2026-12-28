<!-- projects/fireux/fireux-app/app/pages/projects/[id]/index.vue -->
<template>
  <ProjectDetail :id="id" />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default', key: route => route.path, props: true })
defineProps<{ id: string }>()
</script>
