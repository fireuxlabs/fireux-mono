<!-- projects/fireux/fireux-app/app/pages/projects/[id]/index.vue -->
<template>
  <ProjectDetail :project-detail="projectDetail" />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default', key: route => route.path })

const route = useRoute()
const projectDetail = useProject().detail(() => typeof route.params.id === 'string' ? route.params.id : undefined)
</script>
