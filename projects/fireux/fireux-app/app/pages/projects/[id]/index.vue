<!-- projects/fireux/fireux-app/app/pages/projects/[id]/index.vue -->
<template>
  <ProjectDetail :id="id" />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })

const route = useRoute()
const id = typeof route.params.id === 'string' ? route.params.id : undefined
</script>
