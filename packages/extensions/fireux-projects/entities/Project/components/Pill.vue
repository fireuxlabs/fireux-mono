<!-- packages/extensions/fireux-projects/entities/Project/components/Pill.vue -->
<template>
  <span class="record-identity">
    <UAvatar as="span" :alt="project.name" size="sm" aria-hidden="true" />
    {{ project.name }}
  </span>
</template>

<script setup lang="ts">
import type { ProjectRead } from '../shared/project.model'

defineProps<{ project: ProjectRead }>()
</script>

<style scoped>
.record-identity {
  display: inline-flex;
  align-items: center;
  gap: calc(var(--spacing) * 3);
  overflow-wrap: anywhere;
}
</style>
