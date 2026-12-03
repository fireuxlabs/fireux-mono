<!-- packages/extensions/fireux-projects/layer/app/components/Project/Detail.vue -->
<template>
  <ProjectDetailCard v-if="data" :project="data" />
</template>

<script setup lang="ts">
const { data } = useProject()
</script>
