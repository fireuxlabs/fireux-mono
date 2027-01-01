<!-- packages/extensions/fireux-projects/entities/Project/components/Pill.vue -->
<template>
  <span class="record-identity record-pill">
    <UAvatar :src="mounted ? publicLogoSrc : undefined" :alt="project.name" size="xl" class="record-monogram" aria-hidden="true" />
    {{ project.name }}
  </span>
</template>

<script setup lang="ts">
import type { ProjectRead } from '../shared/project.model'

defineProps<{ project: ProjectRead; publicLogoSrc?: string }>()

// Attach the image error handler before a failed request can hide the initials.
const mounted = ref(false)
onMounted(() => { mounted.value = true })
</script>
