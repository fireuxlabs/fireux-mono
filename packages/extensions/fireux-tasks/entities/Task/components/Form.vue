<!-- packages/extensions/fireux-tasks/entities/Task/components/Form.vue -->
<template>
  <UForm class="fields" :state="draft" :disabled="saving" @submit="save">
    <UFormField label="Name" name="name" required>
      <UInput v-model="draft.name" size="xl" color="neutral" required autofocus />
    </UFormField>
    <UFormField label="Description" name="description">
      <UTextarea v-model="draft.description" size="xl" color="neutral" :rows="3" />
    </UFormField>
    <UFormField label="Due date" name="due_on">
      <UInput v-model="draft.due_on" type="date" size="xl" color="neutral" />
    </UFormField>
    <UFormField v-if="links" label="Link to" name="link" hint="Optional">
      <USelectMenu v-model="links.selected.value" :items="links.items.value" value-key="value" size="xl" color="neutral"
        :loading="!links.ready.value" :disabled="!links.ready.value" />
    </UFormField>
    <UAlert v-if="links?.error.value" color="neutral" title="Links unavailable. Existing links will be kept." />
    <UAlert v-if="error" color="error" :title="error" />
    <div class="actions">
      <UButton type="button" size="xl" color="neutral" variant="outline" label="Cancel" :disabled="saving" @click="$emit('close')" />
      <UButton type="submit" size="xl" color="neutral" :label="task ? 'Save' : 'Create task'" :loading="saving" :disabled="!draft.name.trim()" />
    </div>
  </UForm>
</template>

<script setup lang="ts">
import type { TaskParent, TaskCreate, TaskRead } from '../shared/task.model'

const { parent, task, submit } = defineProps<{
  parent: TaskParent
  task?: TaskRead
  submit: (fields: TaskCreate, signal: AbortSignal) => Promise<void>
}>()
const emit = defineEmits<{ close: [] }>()
const useLinks = inject<((parent: TaskParent, task?: TaskRead) => {
  selected: Ref<string>
  fields: Ref<Partial<TaskCreate>>
  items: Ref<{ label: string; value: string }[]>
  ready: Ref<boolean>
  error: Ref<boolean>
} | undefined) | undefined>('taskLinks', undefined)
const links = useLinks?.(parent, task)
const draft = reactive({
  name: task?.name ?? '', description: task?.description ?? '', due_on: task?.due_on ?? '',
})
const saving = ref(false)
const error = ref('')
const controller = new AbortController()
onBeforeUnmount(() => controller.abort())
defineExpose({ saving })

async function save() {
  if (saving.value || !draft.name.trim()) return
  saving.value = true
  error.value = ''
  try {
    await submit({
      name: draft.name.trim(), description: draft.description.trim(),
      ...(draft.due_on && { due_on: draft.due_on }),
      ...links?.fields.value,
    }, controller.signal)
    if (!controller.signal.aborted) emit('close')
  } catch {
    error.value = 'Could not save the task. Check the date and linked record.'
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.fields { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1rem; }
.fields :deep([data-slot="container"] > *) { width: 100%; }
.actions { display: flex; flex-wrap: wrap; gap: .75rem; }
</style>
