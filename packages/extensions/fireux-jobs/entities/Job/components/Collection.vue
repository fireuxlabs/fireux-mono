<!-- packages/extensions/fireux-jobs/entities/Job/components/Collection.vue -->
<template>
  <UPageGrid>
    <JobCell
      v-for="job in jobs"
      :key="job.id"
      :job="job"
    />
  </UPageGrid>
</template>

<script setup lang="ts">
const { data: jobs } = await useJob().read()
</script>
