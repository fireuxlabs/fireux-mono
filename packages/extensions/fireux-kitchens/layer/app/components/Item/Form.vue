<template>
  <UPageCard :title="item ? 'Edit item' : 'New item'">
    <UForm :state="form" :validate="validate" :disabled="submitting" @submit="submit">
      <UFormField label="Name" name="name" required>
        <UInput v-model="form.name" />
      </UFormField>
      <UFormField label="Description" name="description">
        <UTextarea v-model="form.description" />
      </UFormField>
      <UAlert v-if="error" color="error" variant="subtle" :title="error" role="alert" />
      <UButton type="submit" :label="item ? 'Save changes' : 'Create item'" :loading="submitting" />
      <UButton type="button" label="Cancel" color="neutral" variant="ghost" @click="emit('cancel')" />
    </UForm>
  </UPageCard>
</template>

<script setup lang="ts">
const props = defineProps<{
  kitchenId: string
  item?: { id: string; name: string; description?: string }
}>()
const emit = defineEmits<{
  saved: [item: { id: string; name: string; description?: string }]
  cancel: []
}>()
const form = reactive({ name: props.item?.name ?? '', description: props.item?.description ?? '' })
const session = useAuth()
const submitting = ref(false)
const error = ref('')
let request: AbortController | undefined

function validate(state: typeof form) {
  return state.name.trim() ? [] : [{ name: 'name', message: 'Enter an Item name.' }]
}

watch(() => session?.user.value, () => request?.abort(), { flush: 'sync' })
onScopeDispose(() => request?.abort())

async function submit() {
  const user = session?.user.value
  if (!session?.ready.value || !user || submitting.value) return

  const body = { name: form.name, description: form.description }
  const controller = new AbortController()
  const { signal } = controller
  request = controller
  submitting.value = true
  error.value = ''

  try {
    const token = await user.getIdToken()
    if (signal.aborted) return
    const path = `/api/kitchen/${encodeURIComponent(props.kitchenId)}/items` as const
    const options = { body, signal, headers: { Authorization: `Bearer ${token}` }, retry: 0 }
    const saved = props.item
      ? await $fetch(`${path}/${encodeURIComponent(props.item.id)}/update`, { ...options, method: 'PATCH' })
      : await $fetch(`${path}/create`, { ...options, method: 'POST' })
    if (!signal.aborted) emit('saved', saved)
  } catch (cause) {
    if (!signal.aborted) {
      const response = cause as { statusCode?: number; statusMessage?: string } | null
      error.value = response?.statusCode === 400 && response.statusMessage
        ? response.statusMessage
        : 'Could not save this item. Please try again.'
    }
  } finally {
    request = undefined
    submitting.value = false
  }
}
</script>
