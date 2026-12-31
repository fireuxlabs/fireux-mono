<!-- packages/extensions/fireux-projects/entities/Project/components/Pill.vue -->
<template>
  <span class="record-identity">
    <UAvatar :src="publicLogoSrc" :alt="project.name" size="xl" class="record-monogram" aria-hidden="true" />
    {{ project.name }}
  </span>
</template>

<script setup lang="ts">
import type { ProjectRead } from '../shared/project.model'

defineProps<{ project: ProjectRead; publicLogoSrc?: string }>()
</script>
