<!-- packages/extensions/fireux-jobs/entities/Job/components/Pill.vue -->
<template>
  <span class="record-identity">
    <UAvatar :alt="job.name" size="sm" aria-hidden="true" />
    {{ job.name }}
  </span>
</template>

<script setup lang="ts">
import type { JobRead } from '../shared/job.model'

defineProps<{ job: JobRead }>()
</script>
