<!-- packages/extensions/fireux-projects/entities/Project/components/Detail.vue -->
<template>
  <UPageHeader v-if="project?.id === props.id" class="record-summary" :description="project.description">
    <template #title>
      <ProjectPill :project="project" />
    </template>
  </UPageHeader>
</template>

<script setup lang="ts">
const props = defineProps<{ id: string }>()
const { data: project, error } = await useProject().read(() => props.id)
if (error.value) throw createError({ statusCode: error.value.statusCode ?? 500 })
if (!project.value) throw createError({ statusCode: 404 })
useHead({ title: () => project.value?.name })
</script>
