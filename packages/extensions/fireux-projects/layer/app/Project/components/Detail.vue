<!-- packages/extensions/fireux-projects/layer/app/Project/components/Detail.vue -->
<template>
  <ProjectDetailCard v-if="data" :project="data" />
</template>

<script setup lang="ts">
const { id } = defineProps<{ id?: string }>()
const { data } = useProject({ id })
</script>
