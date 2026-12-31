<!-- packages/extensions/fireux-workspace/app/components/Workspace/Edit.vue -->
<template>
  <template v-if="!draft">
    <p v-if="entity.description" class="workspace-description">{{ entity.description }}</p>
    <div class="workspace-buttons">
      <UButton
        ref="editButton"
        color="neutral"
        variant="outline"
        size="xl"
        icon="i-lucide-pencil"
        label="Edit"
        @click="draft = { name: entity.name, description: entity.description }"
      />
    </div>
  </template>
  <UForm v-else class="workspace-fields" :state="draft" :disabled="saving" @submit="save">
    <UFormField v-if="logo" label="Logo" hint="Private" help="PNG up to 1 MiB and 1024 × 1024 pixels" :error="fileError">
      <div class="workspace-logo">
        <UAvatar :src="preview || (removing ? undefined : logo.image)" :alt="draft.name" size="xl" class="record-monogram" />
        <UFileUpload
          v-slot="{ open }" v-model="file" accept="image/png" :preview="false" :dropzone="false"
          @reject="fileError = 'Choose a PNG image.'"
        >
          <UButton type="button" color="neutral" variant="outline" :label="logo.image || file ? 'Replace logo' : 'Choose logo'" @click="open()" />
        </UFileUpload>
        <UButton v-if="file || fileError" type="button" color="neutral" variant="ghost" label="Discard file" @click="resetLogo" />
        <UButton
          v-else-if="logo.image" type="button" color="neutral" variant="ghost"
          :label="removing ? 'Keep logo' : 'Remove logo'" @click="removing = !removing"
        />
      </div>
    </UFormField>
    <p v-else-if="notice" class="workspace-description">{{ notice }}</p>
    <UFormField label="Name" name="name" required>
      <UInput v-model="draft.name" class="workspace-input" size="xl" color="neutral" autofocus :maxlength="entityNameLimit">
        <template #trailing>
          <UAvatar v-if="draft.name.trim()" :alt="draft.name" size="xs" class="record-monogram" aria-hidden="true" />
        </template>
      </UInput>
    </UFormField>
    <UFormField label="Description" hint="Optional" name="description">
      <UTextarea v-model="draft.description" class="workspace-input" size="xl" color="neutral" :rows="4" :maxlength="entityDescriptionLimit" />
    </UFormField>
    <UAlert v-if="error" color="error" :title="error" />
    <div class="workspace-buttons">
      <UButton type="submit" color="neutral" size="xl" icon="i-lucide-check" label="Save" :loading="saving" />
      <UButton type="button" color="neutral" variant="outline" size="xl" label="Cancel" @click="cancel" />
    </div>
  </UForm>
</template>

<script setup lang="ts">
import type { WorkspaceEntity, WorkspaceLogo } from '../../../shared/entity'

const { id, entity, update, logoPath } = defineProps<{
  id: string
  logoPath?: `/api/${string}`
  entity: WorkspaceEntity
  update: (id: string, changes: Partial<WorkspaceEntity>, signal: AbortSignal) => Promise<unknown>
}>()
const editButton = useTemplateRef('editButton')
const draft = ref<WorkspaceEntity>()
const saving = ref(false)
const error = ref('')
const request = new AbortController()
onScopeDispose(() => request.abort())

const { $firebaseFetch } = useNuxtApp()
const logo = shallowRef<WorkspaceLogo>()
const file = shallowRef<File | null>(null)
const removing = ref(false)
const preview = ref('')
const fileError = ref('')
const notice = ref('')
defineExpose({ image: computed(() => logo.value?.image) })

function setLogo(response: unknown) {
  const { revision, image } = response as WorkspaceLogo
  if (typeof revision !== 'string' || (image !== undefined && !image.startsWith('data:image/png;base64,'))) {
    throw new Error('Invalid logo response')
  }
  if (!request.signal.aborted) logo.value = { revision, image }
}

if (logoPath && $firebaseFetch) {
  $firebaseFetch(logoPath, { signal: request.signal }).then(setLogo).catch(cause => {
    notice.value = cause?.statusCode === 409 ? 'Existing artwork is read-only.' : 'Logo editing is unavailable.'
  })
}

watch(file, (selected, _, cleanup) => {
  preview.value = fileError.value = ''
  removing.value = false
  if (!selected) return
  if (selected.type !== 'image/png' || selected.size > 1024 * 1024) {
    fileError.value = 'Choose a PNG up to 1 MiB.'
    return
  }
  const url = URL.createObjectURL(selected)
  preview.value = url
  cleanup(() => URL.revokeObjectURL(url))
})

function resetLogo() {
  file.value = null
  removing.value = false
  fileError.value = ''
}

function cancel() {
  draft.value = undefined
  resetLogo()
  error.value = ''
  nextTick(() => editButton.value?.$el.focus())
}

async function save() {
  if (!draft.value || saving.value || fileError.value) return
  const result = readEntityFields(draft.value)
  if ('error' in result) {
    error.value = result.error
    return
  }
  const { changes } = result
  if (changes.name === entity.name) delete changes.name
  if (changes.description === entity.description) delete changes.description
  saving.value = true
  error.value = ''
  let logoSaved = false
  try {
    if (logoPath && logo.value && (file.value || removing.value)) {
      const path = `${logoPath}?revision=${encodeURIComponent(logo.value.revision)}` as const
      setLogo(await $firebaseFetch(path, {
        method: file.value ? 'POST' : 'DELETE', body: file.value ?? undefined, signal: request.signal,
      }))
      if (request.signal.aborted) return
      logoSaved = true
      resetLogo()
    }
    if (Object.keys(changes).length) await update(id, changes, request.signal)
    cancel()
  } catch (cause) {
    if (request.signal.aborted) return
    const code = cause instanceof Error && 'statusCode' in cause ? cause.statusCode : undefined
    if ((file.value || removing.value) && (code === 404 || code === 409 || code === 503)) {
      resetLogo()
      logo.value = undefined
      notice.value = code === 409 ? 'The logo changed. Reload before editing it again.' : 'Logo editing is unavailable.'
    } else if (file.value && [400, 413, 415].includes(Number(code))) {
      fileError.value = 'Choose a valid PNG within the size limits.'
    } else {
      error.value = logoSaved ? 'Logo saved. Could not save the text.' : 'Could not save your changes.'
    }
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.workspace-logo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: calc(2 * var(--spacing));
}
</style>
