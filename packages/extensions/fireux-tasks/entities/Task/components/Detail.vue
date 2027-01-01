<!-- packages/extensions/fireux-tasks/entities/Task/components/Detail.vue -->
<template>
  <section class="detail">
    <UButton :to="backTo" color="neutral" variant="ghost" icon="i-lucide-arrow-left" label="Tasks" />
    <UAlert v-if="error" color="neutral" title="Task unavailable">
      <template #actions><UButton color="neutral" label="Try again" @click="refresh()" /></template>
    </UAlert>
    <template v-else-if="task?.id === id">
      <UCard v-if="mode === 'edit'">
        <TaskForm :parent="parent" :task="task" :submit="update" @close="mode = 'view'" />
      </UCard>
      <TaskInFocus v-else v-slot="{ busy }" :task="task" :today="today" :disabled="mode === 'delete'"
        :update="directory.update">
        <template v-if="mode === 'delete'">
          <UButton color="neutral" variant="outline" size="xl" label="Cancel" :disabled="deleting" @click="mode = 'view'" />
          <UButton color="error" size="xl" label="Confirm delete" :loading="deleting" @click="remove" />
        </template>
        <template v-else>
          <UButton color="neutral" variant="outline" size="xl" label="Edit" :disabled="busy" @click="edit" />
          <UButton v-if="!task.legacy" color="neutral" variant="ghost" size="xl" label="Delete" :disabled="busy" @click="mode = 'delete'" />
        </template>
      </TaskInFocus>
      <UAlert v-if="mode === 'delete' && failure" color="error" :title="failure" />
    </template>
    <UProgress v-else aria-label="Loading task" />
  </section>
</template>

<script setup lang="ts">
import { optionalFields, type TaskParent, type TaskCreate, type TaskUpdate } from '../shared/task.model'

const { parent, id, backTo } = defineProps<{ parent: TaskParent; id: string; backTo: string }>()
const directory = useTask(parent)
const { data: task, error, refresh } = directory.read(() => id)
const today = useWorkspaceToday()
const mode = ref<'view' | 'edit' | 'delete'>('view')
const failure = ref('')
const deleting = ref(false)
const controller = new AbortController()
onBeforeUnmount(() => controller.abort())

let original = task.value
function edit() {
  original = task.value
  mode.value = 'edit'
}

async function update(input: TaskCreate, signal: AbortSignal) {
  const changes: TaskUpdate = {}
  if (input.name !== original?.name) changes.name = input.name
  if (input.description !== original?.description) changes.description = input.description
  for (const key of optionalFields) {
    if (input[key] !== original?.[key]) changes[key] = input[key] ?? null
  }
  if (Object.keys(changes).length) await directory.update(id, changes, signal)
  mode.value = 'view'
}

async function remove() {
  if (deleting.value) return
  deleting.value = true
  try {
    await directory.delete(id, controller.signal)
    if (!controller.signal.aborted) await navigateTo(backTo)
  } catch {
    failure.value = 'Could not delete this task. Shared or dependent records are protected.'
  } finally {
    deleting.value = false
  }
}
</script>

<style scoped>
.detail { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.25rem; max-width: 40rem; margin: auto; }
.detail > a { justify-self: start; }
</style>
