<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Form.vue -->
<template>
  <UForm :state="fields" @submit="save">
    <UPageBody>
    <UFormField label="Menu name" name="name" required>
      <UInput v-model="fields.name" :readonly="menu && isDefaultMenu(menu.id)" maxlength="80" :disabled="busy || saving" required />
    </UFormField>
    <UFormField label="Menu description" name="description">
      <UTextarea v-model="fields.description" maxlength="500" :disabled="busy || saving" />
    </UFormField>
    <UAlert v-if="error" color="error" :title="error" />
    <UButton type="submit" :label="label" :loading="saving" :disabled="busy || !fields.name.trim()" />
    </UPageBody>
  </UForm>
</template>

<script setup lang="ts">
import { isDefaultMenu } from '../shared/defaults'

const props = defineProps<{
  menu?: { id: string; name: string; description: string }
  label: string
  busy?: boolean
  submit: (fields: { name: string; description: string }, signal: AbortSignal) => Promise<unknown>
}>()

const fields = reactive({ name: props.menu?.name ?? '', description: props.menu?.description ?? '' })
const toast = useToast()
const saving = ref(false)
const error = ref('')
let request: AbortController | undefined

onScopeDispose(() => request?.abort())

async function save() {
  if (saving.value || props.busy) return
  const controller = new AbortController()
  request = controller
  saving.value = true
  error.value = ''
  try {
    await props.submit({ ...fields }, controller.signal)
    if (!controller.signal.aborted) toast.add({ title: 'Changes saved', duration: 1800 })
    if (!controller.signal.aborted && props.menu) {
      fields.name = props.menu.name
      fields.description = props.menu.description
    }
  } catch {
    if (!controller.signal.aborted) error.value = 'Could not save the Menu.'
  } finally {
    request = undefined
    saving.value = false
  }
}
</script>
