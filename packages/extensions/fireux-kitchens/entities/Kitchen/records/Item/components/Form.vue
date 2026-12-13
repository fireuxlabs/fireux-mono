<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Form.vue -->
<template>
  <UForm :state="fields" @submit="save">
    <UPageBody>
    <UFormField label="Name" name="name" required>
      <UInput v-model="fields.name" :disabled="saving" required />
    </UFormField>
    <UFormField label="Description" name="description">
      <UTextarea v-model="fields.description" :disabled="saving" />
    </UFormField>
    <UAlert v-if="error" color="error" :title="error" />
    <UButton type="submit" :label="label" :loading="saving" :disabled="!fields.name.trim()" />
    </UPageBody>
  </UForm>
</template>

<script setup lang="ts">
const props = defineProps<{
  item?: { name: string; description: string }
  label: string
  submit: (fields: { name: string; description: string }, signal: AbortSignal) => Promise<unknown>
}>()

const fields = reactive({ name: props.item?.name ?? '', description: props.item?.description ?? '' })
const toast = useToast()
const saving = ref(false)
const error = ref('')
let request: AbortController | undefined

onScopeDispose(() => request?.abort())

async function save() {
  if (saving.value) return
  const controller = new AbortController()
  request = controller
  saving.value = true
  error.value = ''
  try {
    await props.submit({ ...fields }, controller.signal)
    if (!controller.signal.aborted) toast.add({ title: 'Changes saved', duration: 1800 })
  } catch {
    if (!controller.signal.aborted) error.value = 'Could not save the Item.'
  } finally {
    request = undefined
    saving.value = false
  }
}
</script>
