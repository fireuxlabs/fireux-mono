<!-- packages/extensions/fireux-projects/entities/Project/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card"
    :as="{ title: 'h2' }"
    :aria-label="project.name"
    :description="project.description"
    :to="`/projects/${encodeURIComponent(project.id)}`"
    :prefetch="false"
  >
    <template #title>
      <ProjectPill :project="project" />
      <UIcon name="i-lucide-arrow-right" class="record-link" aria-hidden="true" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { ProjectRead } from '../shared/project.model'

defineProps<{ project: ProjectRead }>()
</script>
