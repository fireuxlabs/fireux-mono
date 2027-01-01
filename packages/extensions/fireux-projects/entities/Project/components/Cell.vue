<!-- packages/extensions/fireux-projects/entities/Project/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card record-cell"
    :as="{ title: 'h2' }"
    :aria-label="project.name"
    :description="project.description"
    :to="to === false ? undefined : to ?? `/projects/${encodeURIComponent(project.id)}`"
    :prefetch="false"
  >
    <template #title>
      <ProjectPill :project="project" :logo-src="logoSrc" />
      <span v-if="to !== false" class="record-link" aria-hidden="true"><UIcon name="i-lucide-arrow-up-right" /></span>
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { ProjectRead } from '../shared/project.model'

const { to = undefined } = defineProps<{ project: ProjectRead; logoSrc?: string; to?: string | false }>()
</script>
