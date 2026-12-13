<!-- projects/misebox/misebox-app/app/components/Kitchen/WorkspaceDetail.vue -->
<template>
  <template v-if="kitchen">
    <Teleport to="#workspace-entity-name">
      {{ kitchen.name }}
    </Teleport>
    <KitchenDetailCard :kitchen="kitchen" />
    <UFormField label="Kitchen name" name="name">
      <UInput
        :model-value="draft.name ?? kitchen.name"
        :disabled="saving"
        maxlength="80"
        @update:model-value="draft.name = $event"
        @blur="save('name')"
      />
    </UFormField>
    <UFormField label="Description" name="description">
      <UTextarea
        :model-value="draft.description ?? kitchen.description"
        :disabled="saving"
        maxlength="500"
        @update:model-value="draft.description = $event"
        @blur="save('description')"
      />
    </UFormField>
    <UFormField label="Currency" name="currency">
      <UInput
        :model-value="draft.currency ?? kitchen.currency ?? ''"
        :disabled="saving"
        :readonly="!!kitchen.currency"
        maxlength="3"
        placeholder="CHF"
        @update:model-value="draft.currency = $event"
        @blur="save('currency')"
      />
    </UFormField>
    <USwitch
      label="Visibility"
      :model-value="draft.visible ?? kitchen.visible"
      :disabled="saving"
      @update:model-value="draft.visible = $event; save('visible')"
    />
    <p v-if="saving" role="status">Saving Kitchen changes…</p>
    <p v-if="error" role="alert">{{ error }}</p>
  </template>
  <UAlert v-else-if="detailError" color="error" title="Could not load the Kitchen." />
</template>

<script setup lang="ts">
import { isCurrency } from 'fireux-core/currency'

const workspace = useKitchenWorkspace()
const { data: kitchen, error: detailError, update } = workspace.detail()
const draft = reactive<Parameters<typeof update>[0]>({})
const request = shallowRef<AbortController>()
const saving = computed(() => !!request.value)
const error = ref('')

watch([workspace.auth.uid, workspace.kitchenId], () => {
  request.value?.abort()
  request.value = undefined
  delete draft.name
  delete draft.description
  delete draft.currency
  delete draft.visible
  error.value = ''
}, { flush: 'sync' })
onScopeDispose(() => request.value?.abort())

async function save(field: keyof typeof draft) {
  const current = kitchen.value
  const input = draft[field]
  if (!current || input === undefined || saving.value) return

  const value = field === 'currency' && typeof input === 'string'
    ? input.trim().toUpperCase()
    : typeof input === 'string' ? input.trim() : input
  error.value = ''
  if (field === 'name' && !value) {
    error.value = 'Enter a Kitchen name.'
    return
  }
  if (field === 'currency' && value && !isCurrency(value)) {
    error.value = 'Enter a supported currency code such as CHF.'
    return
  }
  if (value === current[field] || (field === 'currency' && !value)) {
    delete draft[field]
    return
  }

  const controller = new AbortController()
  request.value = controller
  try {
    await update({ [field]: value }, controller.signal)
    if (!controller.signal.aborted) delete draft[field]
  } catch {
    if (!controller.signal.aborted) {
      if (field === 'visible') delete draft.visible
      error.value = 'Could not save the Kitchen change.'
    }
  } finally {
    if (request.value === controller) request.value = undefined
  }
}
</script>
