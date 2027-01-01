<!-- packages/extensions/fireux-projects/entities/Project/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card record-cell"
    :as="{ title: 'h2' }"
    :aria-label="project.name"
    :description="project.description"
    :to="to ?? `/projects/${encodeURIComponent(project.id)}`"
    :prefetch="false"
  >
    <template #title>
      <ProjectPill :project="project" :public-logo-src="publicLogoSrc" />
      <span class="record-link" aria-hidden="true"><UIcon name="i-lucide-arrow-up-right" /></span>
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { ProjectRead } from '../shared/project.model'

defineProps<{ project: ProjectRead; publicLogoSrc?: string; to?: string }>()
</script>
