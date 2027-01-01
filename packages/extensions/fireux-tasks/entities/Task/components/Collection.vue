<!-- packages/extensions/fireux-tasks/entities/Task/components/Collection.vue -->
<template>
  <WorkspaceWorkingIndex title="Tasks" :records="records" :open-record="taskTo"
    :search-text="task => [task.name, task.description].join(' ')">
    <template v-if="tasks || form?.saving" #actions>
      <USelect v-model="filter" aria-label="Status" color="neutral" size="xl" :items="['Open', 'Completed', 'All']" />
      <UModal title="New task" :dismissible="!form?.saving" :close="!form?.saving">
        <UButton color="neutral" size="xl" icon="i-lucide-plus" label="New task" />
        <template #body="{ close }">
          <TaskForm ref="form" :parent="parent" :submit="create" @close="close()" />
        </template>
      </UModal>
    </template>
    <template #cell="{ record, selected, select }">
      <TaskCell :task="record" :today="today" :selected="selected" @select="select" />
    </template>
    <template #focus="{ record }">
      <TaskInFocus :key="record.id" :task="record" :today="today" :to="taskTo(record.id)" :update="directory.update" />
    </template>
    <UAlert v-if="error" color="neutral" title="Tasks unavailable">
      <template #actions><UButton color="neutral" label="Try again" @click="refresh()" /></template>
    </UAlert>
    <UProgress v-else-if="!tasks" aria-label="Loading tasks" />
    <UEmpty v-else icon="i-lucide-list-checks" :title="tasks.length ? 'No matching tasks' : 'No tasks yet'" />
  </WorkspaceWorkingIndex>
</template>

<script setup lang="ts">
import type { TaskParent, TaskCreate } from '../shared/task.model'

const { parent, taskTo } = defineProps<{ parent: TaskParent; taskTo: (id: string) => string }>()
const directory = useTask(parent)
const { data: tasks, error, refresh } = directory.read()
const today = useWorkspaceToday()
const form = useTemplateRef('form')
const filter = ref('Open')
const records = computed(() => tasks.value?.filter(task =>
  filter.value === 'All' || (task.status === 'done') === (filter.value === 'Completed')))

async function create(input: TaskCreate, signal: AbortSignal) {
  const saved = await directory.create(input, signal)
  if (!signal.aborted) await navigateTo(taskTo(saved.id))
}
</script>
