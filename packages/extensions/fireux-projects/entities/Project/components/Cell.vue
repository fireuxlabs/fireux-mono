<!-- packages/extensions/fireux-projects/entities/Project/components/Cell.vue -->
<template>
  <UPageCard
    variant="ghost"
    :title="project.name"
    :description="project.description"
    :to="`/projects/${encodeURIComponent(project.id)}`"
    :prefetch="false"
  />
</template>

<script setup lang="ts">
import type { ProjectRead } from '../shared/project.model'

defineProps<{ project: ProjectRead }>()
</script>
