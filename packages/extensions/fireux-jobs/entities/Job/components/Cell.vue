<!-- packages/extensions/fireux-jobs/entities/Job/components/Cell.vue -->
<template>
  <UPageCard
    variant="ghost"
    :title="job.name"
    :description="job.description"
  />
</template>

<script setup lang="ts">
import type { JobRead } from '../shared/job.model'

defineProps<{ job: JobRead }>()
</script>
