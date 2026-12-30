<!-- packages/extensions/fireux-projects/entities/Project/components/Cell.vue -->
<template>
  <UPageCard
    :to="`/projects/${encodeURIComponent(project.id)}`"
    :prefetch="false"
    :as="{ title: 'h2' }"
    :title="project.name"
  >
    <template #title>
      <span class="record-title">
        <ProjectPill :project="project" />
        <UIcon class="record-arrow" name="i-lucide-arrow-right" aria-hidden="true" />
      </span>
    </template>
    <template v-if="project.description" #description>
      <span class="record-summary">{{ project.description }}</span>
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { ProjectRead } from '../shared/project.model'

defineProps<{ project: ProjectRead }>()
</script>

<style scoped>
.record-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: calc(var(--spacing) * 3);
}

.record-arrow {
  flex: none;
  color: var(--ui-text-muted);
}

.record-summary {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
  overflow-wrap: anywhere;
}
</style>
