<!-- packages/extensions/fireux-tasks/entities/Task/components/Cell.vue -->
<template>
  <UPageCard class="record-card working-cell" :as="{ title: 'h2' }" :description="task.description">
    <template #title>
      <UIcon :name="task.status === 'done' ? 'i-lucide-circle-check' : 'i-lucide-circle'" aria-hidden="true" />
      {{ task.name }}
      <button type="button" :aria-label="task.name" :aria-pressed="selected" @click="$emit('select')">
        <UIcon name="i-lucide-chevron-right" aria-hidden="true" />
      </button>
    </template>
    <template #footer>
      <UBadge v-if="task.status === 'done'" color="neutral" label="Completed" />
      <UBadge v-if="task.status === 'in_progress'" color="neutral" label="In progress" />
      <WorkspaceDate v-if="task.status !== 'done'" :date="task.due_on" :today="today" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { TaskRead } from '../shared/task.model'

defineProps<{ task: TaskRead; today: string; selected: boolean }>()
defineEmits<{ select: [] }>()
</script>
