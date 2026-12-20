<!-- packages/extensions/fireux-projects/entities/Project/components/Detail.vue -->
<template>
  <UProgress v-if="!mounted || status === 'pending' || status === 'idle'" />
  <UAlert v-else-if="error" color="error" title="Could not load this project.">
    <template #actions><UButton label="Retry" @click="refresh()" /></template>
  </UAlert>
  <UCard v-else-if="project">
    <template #header>
      <h2>{{ project.name }}</h2>
    </template>
    <p v-if="project.description">{{ project.description }}</p>
  </UCard>
  <UEmpty v-else title="Project unavailable" />
</template>

<script setup lang="ts">
const { projectDetail } = defineProps<{
  projectDetail: ReturnType<ReturnType<typeof useProject>['detail']>
}>()
const { data: project, status, error, refresh } = projectDetail
const mounted = ref(false)
onMounted(() => { mounted.value = true })
</script>
