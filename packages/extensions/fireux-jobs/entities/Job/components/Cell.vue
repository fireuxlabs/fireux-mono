<!-- packages/extensions/fireux-jobs/entities/Job/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card"
    variant="soft"
    :as="{ title: 'h2' }"
    :description="job.description"
  >
    <template #title>
      <JobPill :job="job" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { JobRead } from '../shared/job.model'

defineProps<{ job: JobRead }>()
</script>
