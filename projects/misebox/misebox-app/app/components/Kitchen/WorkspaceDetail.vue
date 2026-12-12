<!-- projects/misebox/misebox-app/app/components/Kitchen/WorkspaceDetail.vue -->
<template>
  <template v-if="kitchen">
    <Teleport to="#workspace-entity-name">
      {{ kitchen.name }}
    </Teleport>
    <KitchenDetailCard :kitchen="kitchen" />
    <UFormField label="Kitchen name" name="kitchenName" :error="error">
      <UInput
        :model-value="draft ?? kitchen.name"
        :disabled="saving"
        maxlength="80"
        @update:model-value="draft = $event"
        @blur="saveName"
      />
    </UFormField>
    <p v-if="saving" role="status">Saving name…</p>
  </template>
  <UAlert v-else-if="detailError" color="error" title="Could not load the Kitchen." />
</template>

<script setup lang="ts">
const workspace = useKitchenWorkspace()
const { data: kitchen, error: detailError, update } = workspace.detail()
const draft = ref<string>()
const saving = ref(false)
const error = ref('')
let request: AbortController | undefined

watch([workspace.auth.uid, workspace.kitchenId], () => {
  request?.abort()
  request = undefined
  draft.value = undefined
  saving.value = false
  error.value = ''
}, { flush: 'sync' })
onScopeDispose(() => request?.abort())

async function saveName() {
  const current = kitchen.value
  if (!current || draft.value === undefined || saving.value) return

  const name = draft.value.trim()
  error.value = ''
  if (!name) {
    error.value = 'Enter a kitchen name.'
    return
  }
  if (name === current.name) {
    draft.value = undefined
    return
  }

  const controller = new AbortController()
  request = controller
  saving.value = true
  try {
    await update({ name }, controller.signal)
    if (!controller.signal.aborted) draft.value = undefined
  } catch {
    if (!controller.signal.aborted) error.value = 'Could not save the Kitchen name.'
  } finally {
    if (request === controller) {
      request = undefined
      saving.value = false
    }
  }
}
</script>
