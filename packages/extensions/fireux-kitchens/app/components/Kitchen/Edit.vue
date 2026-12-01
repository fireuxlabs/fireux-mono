<template>
  <UCard>
    <template #header>
      <h2>Edit Kitchen information</h2>
    </template>

    <UForm class="kitchen-editor" :state="form" :disabled="saving" @submit="save">
      <UFormField label="Name" name="name" required>
        <UInput v-model="form.name" maxlength="80" />
      </UFormField>
      <UFormField label="Description" name="description">
        <UTextarea v-model="form.description" maxlength="500" />
      </UFormField>
      <UFormField label="Slug" name="slug">
        <UInput v-model="form.slug" maxlength="80" placeholder="la-tapberne" />
      </UFormField>
      <UFormField label="Currency" name="currency">
        <UInput v-model="form.currency" maxlength="3" placeholder="CHF" />
      </UFormField>
      <UFormField label="Visibility" name="visible">
        <USelect v-model="form.visibility" :items="visibilityOptions" />
      </UFormField>

      <UAlert v-if="error" color="error" variant="subtle" :title="error" />
      <p v-if="!editingAvailable">Preview only. Saving is available in the Misebox development emulator.</p>
        <div class="kitchen-editor-actions">
        <UButton type="button" label="Cancel" color="neutral" variant="ghost" @click="emit('cancel')" />
        <UButton type="submit" label="Save changes" :disabled="!editingAvailable || !dirty" :loading="saving" />
      </div>
    </UForm>
  </UCard>
</template>

<script setup lang="ts">
import type { InternalApi } from 'nitropack/types'

type KitchenChanges = InternalApi['/api/kitchen/:id/update']['patch']
const props = defineProps<{
  kitchen: { id: string; name: string; description: string; slug?: string; currency?: string; visible?: boolean }
  editingAvailable: boolean
}>()
const emit = defineEmits<{ saved: [changes: KitchenChanges]; cancel: [] }>()
const session = useAuth()
const initial = {
  name: props.kitchen.name,
  description: props.kitchen.description,
  slug: props.kitchen.slug ?? '',
  currency: props.kitchen.currency ?? '',
  visibility: props.kitchen.visible === undefined ? 'unset' : props.kitchen.visible ? 'visible' : 'hidden',
}
const form = reactive({ ...initial })
const visibilityOptions = [
  { label: 'Not set', value: 'unset', disabled: initial.visibility !== 'unset' },
  { label: 'Visible', value: 'visible' },
  { label: 'Hidden', value: 'hidden' },
]
const changes = computed(() => ({
  ...(form.name !== initial.name && { name: form.name }),
  ...(form.description !== initial.description && { description: form.description }),
  ...(form.slug !== initial.slug && { slug: form.slug }),
  ...(form.currency !== initial.currency && { currency: form.currency }),
  ...(form.visibility !== initial.visibility && form.visibility !== 'unset' && { visible: form.visibility === 'visible' }),
}))
const dirty = computed(() => Object.keys(changes.value).length > 0)
const saving = ref(false)
const error = ref('')
let request: AbortController | undefined

watch(() => session?.user.value, () => request?.abort(), { flush: 'sync' })
onScopeDispose(() => request?.abort())

async function save() {
  const user = session?.user.value
  if (!props.editingAvailable || !session?.ready.value || !user || saving.value || !dirty.value) return

  const controller = new AbortController()
  const { signal } = controller
  request = controller
  const body = changes.value
  saving.value = true
  error.value = ''
  try {
    const token = await user.getIdToken()
    if (signal.aborted) return
    const result = await $fetch(`/api/kitchen/${encodeURIComponent(props.kitchen.id)}/update`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body,
      retry: 0,
      signal,
    })
    if (!signal.aborted) emit('saved', result)
  } catch (cause) {
    if (!signal.aborted) {
      const response = cause as { statusCode?: number; statusMessage?: string }
      error.value = ([400, 409].includes(response.statusCode ?? 0) && response.statusMessage)
        || 'Could not save Kitchen changes.'
    }
  } finally {
    if (!signal.aborted) saving.value = false
  }
}
</script>

<style scoped>
.kitchen-editor {
  display: grid;
  gap: calc(var(--spacing) * 4);
}

.kitchen-editor-actions {
  display: flex;
  flex-wrap: wrap;
  gap: calc(var(--spacing) * 2);
}
</style>
