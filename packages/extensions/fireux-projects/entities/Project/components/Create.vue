<!-- packages/extensions/fireux-projects/entities/Project/components/Create.vue -->
<template>
  <UCard>
    <template #header>
      <h2>Create a project</h2>
    </template>
    <UForm :state="form" :validate="validate" :disabled="submitting" @submit="submit">
      <UFormField label="Name" name="name" required>
        <UInput v-model="form.name" :maxlength="entityNameLimit" />
      </UFormField>
      <UFormField label="Description (optional)" name="description">
        <UTextarea v-model="form.description" :maxlength="entityDescriptionLimit" />
      </UFormField>
      <p v-if="failed" role="alert">Could not create the project.</p>
      <UButton type="submit" label="Create project" :loading="submitting" />
    </UForm>
  </UCard>
</template>

<script setup lang="ts">
const { create } = useProject()
const { refresh } = useWorkspace()
const submitting = ref(false)
const controller = new AbortController()
onScopeDispose(() => controller.abort())
const emit = defineEmits<{ created: [id: string] }>()
const form = reactive({ name: '', description: '' })
const failed = ref(false)

function validate(state: typeof form) {
  return !state.name.trim() || state.name.trim().length > entityNameLimit
    ? [{ name: 'name', message: `Enter a project name of up to ${entityNameLimit} characters.` }]
    : []
}

async function submit() {
  if (submitting.value) return
  submitting.value = true
  failed.value = false

  try {
    const project = await create(form, controller.signal)
    if (!project) throw new Error('Project unavailable')
    await refresh()
    if (!controller.signal.aborted) emit('created', project.id)
  } catch {
    if (!controller.signal.aborted) failed.value = true
  } finally {
    submitting.value = false
  }
}
</script>
