<!-- packages/extensions/fireux-projects/entities/Project/components/Pill.vue -->
<template>
  <span class="record-identity">
    <UAvatar :alt="project.name" size="sm" aria-hidden="true" />
    {{ project.name }}
  </span>
</template>

<script setup lang="ts">
import type { ProjectRead } from '../shared/project.model'

defineProps<{ project: ProjectRead }>()
</script>
