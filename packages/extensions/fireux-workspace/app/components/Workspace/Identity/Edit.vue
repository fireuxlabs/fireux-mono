<!-- packages/extensions/fireux-workspace/app/components/Workspace/Identity/Edit.vue -->
<template>
  <template v-if="!draft">
    <p v-if="entity.description" class="workspace-description">{{ entity.description }}</p>
    <dl v-if="savedFields.length" class="identity-grid">
      <div v-for="[name, title] in savedFields" :key="name">
        <dt>{{ title }}</dt>
        <dd>{{ entity.identity?.[name] }}</dd>
      </div>
    </dl>
    <div class="workspace-buttons">
      <UButton
        ref="editButton"
        color="neutral"
        variant="outline"
        size="xl"
        icon="i-lucide-pencil"
        label="Edit"
        @click="edit"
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
    <UFormField label="Name" name="name" required :help="`Up to ${entityNameLimit} characters`">
      <UInput v-model="draft.name" class="workspace-input" size="xl" color="neutral" autofocus :maxlength="entityNameLimit">
        <template #trailing>
          <UAvatar v-if="draft.name.trim()" :alt="draft.name" size="xs" class="record-monogram" aria-hidden="true" />
        </template>
      </UInput>
    </UFormField>
    <UFormField label="Description" hint="Optional" name="description">
      <UTextarea v-model="draft.description" class="workspace-input" size="xl" color="neutral" :rows="4" autoresize :maxrows="12" :maxlength="entityDescriptionLimit" />
    </UFormField>
    <fieldset v-for="group in groups" :key="group.title">
      <legend>{{ group.title }}</legend>
      <div class="identity-grid">
        <UFormField v-for="(title, name) in group.fields" :key="name" :name="name" :label="title">
          <UTextarea
            v-if="name === 'address'" v-model="draft.identity[name]"
            class="workspace-input" color="neutral" size="xl" :rows="2" autoresize :maxlength="500"
          />
          <UInput
            v-else v-model="draft.identity[name]" class="workspace-input" color="neutral" size="xl"
            :type="name === 'website' ? 'url' : name === 'email' ? 'email' : name === 'telephone' ? 'tel' : 'text'"
            :maxlength="254"
          />
        </UFormField>
      </div>
    </fieldset>
    <UAlert v-if="error" color="error" :title="error" />
    <div class="workspace-buttons">
      <UButton type="submit" color="neutral" size="xl" icon="i-lucide-check" label="Save" :loading="saving" />
      <UButton type="button" color="neutral" variant="outline" size="xl" label="Cancel" @click="cancel" />
    </div>
  </UForm>
</template>

<script setup lang="ts">
import type { WorkspaceEntity, WorkspaceLogo } from '../../../../shared/entity'
import { contactFields, identityError, type IdentityFields } from '../../../../shared/identity'

const { id, entity, update, logoPath, label, fields } = defineProps<{
  id: string
  label: string
  fields?: IdentityFields
  logoPath?: `/api/${string}`
  entity: WorkspaceEntity
  update: (id: string, changes: Partial<WorkspaceEntity>, signal: AbortSignal) => Promise<unknown>
}>()
const editButton = useTemplateRef('editButton')
const groups = computed(() => fields
  ? [{ title: 'Contact', fields: contactFields }, { title: label + ' details', fields }]
      .filter(group => Object.keys(group.fields).length)
  : [])
const savedFields = computed(() => groups.value.flatMap(group => Object.entries(group.fields))
  .filter(([name]) => entity.identity?.[name]))
const draft = ref<WorkspaceEntity & { identity: IdentityFields }>()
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

// Compare to the values shown when editing began, so a snapshot cannot turn untouched inputs into edits.
let original = entity
function edit() {
  original = entity
  draft.value = { name: original.name, description: original.description, identity: { ...original.identity } }
}

function cancel() {
  draft.value = undefined
  resetLogo()
  error.value = ''
  nextTick(() => editButton.value?.$el.focus())
}

async function save() {
  if (!draft.value || saving.value || fileError.value) return
  const { name, description, identity } = draft.value
  const result = readEntityFields({ name, description })
  if ('error' in result) {
    error.value = result.error
    return
  }
  const changes: Partial<WorkspaceEntity> = result.changes
  if (changes.name === original.name) delete changes.name
  if (changes.description === original.description) delete changes.description
  for (const [key, raw] of Object.entries(identity)) {
    if (!Object.hasOwn(contactFields, key) && !(fields && Object.hasOwn(fields, key))) continue
    if (raw === original.identity?.[key]) continue
    const value = raw.trim()
    if (value === (original.identity?.[key] ?? '')) continue
    const issue = identityError(key, value)
    if (issue) {
      error.value = issue
      return
    }
    changes.identity ??= {}
    changes.identity[key] = value
  }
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

<style scoped lang="scss">
.identity-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
  gap: calc(5 * var(--spacing));

  > * { min-inline-size: 0; }
  dt { color: var(--ui-text-muted); font-size: var(--text-sm); }
  dd { white-space: pre-wrap; }
}

fieldset {
  min-inline-size: 0;
  border-block-start: 1px solid var(--ui-border);
  padding-block-start: calc(4 * var(--spacing));

  legend {
    padding-inline-end: calc(3 * var(--spacing));
    font-weight: var(--font-weight-semibold);
    color: var(--ui-text-highlighted);
  }
}


.workspace-logo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: calc(2 * var(--spacing));
}
</style>
