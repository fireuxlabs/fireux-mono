<!-- packages/extensions/fireux-jobs/entities/Job/components/Detail.vue -->
<template>
  <UPageHeader v-if="job?.id === props.id" class="record-summary" :description="job.description">
    <template #title>
      <JobPill :job="job" />
    </template>
  </UPageHeader>
</template>

<script setup lang="ts">
const props = defineProps<{ id: string }>()
const { data: job, error } = await useJob().read(() => props.id)
if (error.value) throw createError({ statusCode: error.value.statusCode ?? 500 })
if (!job.value) throw createError({ statusCode: 404 })
useHead({ title: () => job.value?.name })
</script>
