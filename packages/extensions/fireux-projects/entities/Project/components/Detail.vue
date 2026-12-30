<!-- packages/extensions/fireux-projects/entities/Project/components/Detail.vue -->
<template>
  <UPageHeader v-if="project?.id === props.id" :title="project.name">
    <template #title>
      <ProjectPill :project="project" />
    </template>
    <template #headline>
      <UButton to="/projects" icon="i-lucide-arrow-left" color="neutral" variant="link" label="Projects" />
    </template>
    <template v-if="project.description" #description>
      <p class="record-description">{{ project.description }}</p>
    </template>
  </UPageHeader>
</template>

<script setup lang="ts">
const props = defineProps<{ id: string }>()
const { data: project, error } = await useProject().read(() => props.id)
if (error.value) throw createError({ statusCode: error.value.statusCode ?? 500 })
useHead({ title: () => project.value?.name })
</script>

<style scoped>
.record-description {
  max-inline-size: 65ch;
  white-space: pre-line;
  overflow-wrap: anywhere;
}
</style>
