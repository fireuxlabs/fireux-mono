<template>
  <UCard>
    <template #header>
      <h2>Create a project</h2>
    </template>
    <UForm class="project-form" :state="form" :validate="validate" :disabled="submitting" @submit="submit">
      <UFormField label="Name" name="name" required>
        <UInput v-model="form.name" class="project-input" maxlength="80" />
      </UFormField>
      <UFormField label="Description (optional)" name="description">
        <UTextarea v-model="form.description" class="project-input" maxlength="500" />
      </UFormField>
      <UAlert v-if="error" color="error" variant="subtle" :title="error" role="alert" />
      <p v-if="success" role="status">{{ success }}</p>
      <UButton class="project-submit" type="submit" label="Create project" :loading="submitting" />
    </UForm>
  </UCard>
</template>

<script setup lang="ts">
import type { InternalApi } from 'nitropack/types'

const emit = defineEmits<{ created: [project: InternalApi['/api/project/create']['post']] }>()
const session = useAuth()
const form = reactive({ name: '', description: '' })
const submitting = ref(false)
const error = ref('')
const success = ref('')
let request: AbortController | undefined

function validate(state: typeof form) {
  return !state.name.trim() || state.name.trim().length > 80
    ? [{ name: 'name', message: 'Enter a project name of up to 80 characters.' }]
    : []
}

watch(() => session?.user.value, () => request?.abort(), { flush: 'sync' })
onScopeDispose(() => request?.abort())

async function submit() {
  const user = session?.user.value
  if (!session?.ready.value || !user || submitting.value) return

  const body = { name: form.name.trim(), description: form.description.trim() }
  const controller = new AbortController()
  const { signal } = controller
  request = controller
  submitting.value = true
  error.value = ''
  success.value = ''

  try {
    const token = await user.getIdToken()
    if (signal.aborted) return
    const project = await $fetch('/api/project/create', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body,
      retry: 0,
      signal,
    })
    if (!signal.aborted) {
      form.name = ''
      form.description = ''
      success.value = 'Project created.'
      emit('created', project)
    }
  } catch (cause) {
    if (!signal.aborted) {
      const response = cause as { statusCode?: number; statusMessage?: string } | null
      error.value = response?.statusCode === 403 && response.statusMessage
        ? response.statusMessage
        : 'Could not create the project. Please try again.'
    }
  } finally {
    request = undefined
    submitting.value = false
  }
}
</script>

<style scoped>
.project-form {
  display: grid;
  gap: calc(var(--spacing) * 4);
  max-inline-size: 36rem;
}

.project-input {
  inline-size: 100%;
}

.project-submit {
  justify-self: start;
}
</style>
