<!-- packages/extensions/fireux-tasks/entities/Task/components/InFocus.vue -->
<template>
  <UCard class="record-card">
    <div class="focus">
      <UBadge :label="task.status === 'done' ? 'Completed' : task.status === 'in_progress' ? 'In progress' : 'Open'" color="neutral" variant="soft" />
      <component :is="to ? 'h3' : 'h1'">{{ task.name }}</component>
      <p v-if="task.description">{{ task.description }}</p>
      <WorkspaceDate v-if="task.status !== 'done'" :date="task.due_on" :today="today" />
      <span v-else-if="task.due_on">Due <WorkspaceDate :date="task.due_on" /></span>
      <ULink v-if="link" :to="link.to" :prefetch="false">{{ link.label }}</ULink>
      <UAlert v-if="error" color="error" :title="error" />
      <div class="actions">
        <UButton v-if="update" color="neutral" size="xl" :loading="busy" :disabled="disabled"
          :label="task.status !== 'done' ? 'Mark complete' : 'Reopen'" @click="toggle" />
        <UButton v-if="to" color="neutral" variant="outline" size="xl" :to="to" :prefetch="false" label="Open task" />
        <slot :busy="busy" />
      </div>
    </div>
  </UCard>
</template>

<script setup lang="ts">
import type { TaskRead, TaskUpdate } from '../shared/task.model'

const { task, update } = defineProps<{
  task: TaskRead
  today: string
  to?: string
  disabled?: boolean
  update?: (id: string, changes: TaskUpdate, signal: AbortSignal) => Promise<TaskRead>
}>()
const destination = inject<((task: TaskRead) => { label: string; to: string } | undefined) | undefined>('taskDestination', undefined)
const link = computed(() => destination?.(task))
const busy = ref(false)
const error = ref('')
const controller = new AbortController()
onBeforeUnmount(() => controller.abort())

async function toggle() {
  if (!update || busy.value) return
  busy.value = true
  error.value = ''
  try {
    await update(task.id, { status: task.status !== 'done' ? 'done' : 'open' }, controller.signal)
  } catch {
    error.value = 'Could not update this task.'
  } finally {
    busy.value = false
  }
}
</script>

<style scoped>
.focus { display: grid; justify-items: start; gap: 1rem; overflow-wrap: anywhere; }
.focus :is(h1, h3) { font-size: var(--text-xl); font-weight: 600; }
.focus p { white-space: pre-line; }
.actions { display: flex; flex-wrap: wrap; gap: .75rem; }
</style>
