<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/IdentityForm.vue -->
<template>
  <UPageCard orientation="horizontal" icon="i-lucide-store" variant="ghost">
    <template #title><label for="kitchen-name">Kitchen name</label></template>
    <template #description>
      This name appears on your published Menus.
      <p v-if="errors.name" role="alert">{{ errors.name }}</p>
    </template>
    <UInput
      id="kitchen-name"
      :model-value="draft.name ?? name"
      :aria-invalid="!!errors.name"
      :disabled="saving.name"
      :loading="saving.name"
      maxlength="80"
      required
      size="lg"
      @update:model-value="draft.name = $event"
      @keydown.enter.prevent="$event.target.blur()"
      @blur="save('name')"
    />
  </UPageCard>
  <UPageCard orientation="horizontal" icon="i-lucide-text" variant="ghost">
    <template #title><label for="kitchen-description">Description</label></template>
    <template #description>
      Describe your Kitchen in a few words.
      {{ (draft.description ?? description).length }} / 500
      <p v-if="errors.description" role="alert">{{ errors.description }}</p>
    </template>
    <UTextarea
      id="kitchen-description"
      :model-value="draft.description ?? description"
      :aria-invalid="!!errors.description"
      :disabled="saving.description"
      :loading="saving.description"
      maxlength="500"
      :rows="4"
      autoresize
      placeholder="What makes your Kitchen special?"
      @update:model-value="draft.description = $event"
      @blur="save('description')"
    />
  </UPageCard>
</template>

<script setup lang="ts">
const props = defineProps<{ name: string, description: string }>()
const { kitchenDetail: { update } } = useKitchenWorkspace()
const toast = useToast()
const draft = reactive<{ name?: string, description?: string }>({})
const errors = reactive({ name: '', description: '' })
const saving = reactive({ name: false, description: false })
const controller = new AbortController()
onScopeDispose(() => controller.abort())

async function save(field: 'name' | 'description') {
  const value = draft[field]?.trim()
  if (value === undefined || saving[field]) return
  errors[field] = ''
  if (field === 'name' && !value) {
    errors.name = 'Enter a Kitchen name.'
    return
  }
  if (value === props[field]) {
    delete draft[field]
    return
  }

  saving[field] = true
  try {
    await update({ [field]: value }, controller.signal)
    if (controller.signal.aborted) return
    delete draft[field]
    toast.add({ title: field === 'name' ? 'Kitchen name saved' : 'Description saved', duration: 1800 })
  } catch {
    errors[field] = `Could not save the ${field}. Leave the field to retry.`
  } finally {
    saving[field] = false
  }
}
</script>
