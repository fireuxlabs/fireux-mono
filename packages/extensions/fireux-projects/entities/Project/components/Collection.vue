<!-- packages/extensions/fireux-projects/entities/Project/components/Collection.vue -->
<template>
  <UPageGrid>
    <ProjectCell
      v-for="project in projects"
      :key="project.id"
      :project="project"
    />
  </UPageGrid>
</template>

<script setup lang="ts">
const { data: projects } = await useProject().read()
</script>
