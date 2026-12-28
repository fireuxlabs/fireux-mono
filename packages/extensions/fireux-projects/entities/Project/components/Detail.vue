<!-- packages/extensions/fireux-projects/entities/Project/components/Detail.vue -->
<template>
  <WorkspaceDetail v-if="selection" label="Project" :entity="project" :status="status" :refresh="refresh" :create="selection.create" :update="selection.update" />
  <UProgress v-else-if="mounted && status === 'pending'" />
  <UAlert v-else-if="error" color="error" title="Could not load this project.">
    <template #actions><UButton label="Retry" @click="refresh()" /></template>
  </UAlert>
  <UCard v-else-if="project">
    <template #header>
      <h2>{{ project.name }}</h2>
    </template>
    <p v-if="project.description">{{ project.description }}</p>
  </UCard>
  <UEmpty v-else-if="status === 'success'" title="Project unavailable" />
</template>

<script setup lang="ts">
const { id, workspace } = defineProps<{ id?: string, workspace?: boolean }>()
const selection = workspace ? useProjectWorkspace() : undefined
const { data: project, status, error, refresh } = selection ?? useProject().read(() => id)
const mounted = ref(false)
onMounted(() => { mounted.value = true })
</script>
