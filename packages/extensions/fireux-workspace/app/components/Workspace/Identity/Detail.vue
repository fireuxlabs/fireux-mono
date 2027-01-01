<!-- packages/extensions/fireux-workspace/app/components/Workspace/Identity/Detail.vue -->
<template>
  <UCard v-if="editing && update" class="workspace-sheet">
    <WorkspaceIdentityEdit
      :entity="entity" :label="label" :fields="fields" :update="update"
      :logo="logo" :notice="notice" :save-logo="saveLogo" @close="close"
    />
  </UCard>
  <div v-else class="workspace-stack">
    <h1 class="workspace-eyebrow">{{ label }} identity</h1>
    <slot :logo-src="logo?.image" />
    <dl v-if="savedFields.length" class="identity-grid">
      <div v-for="[name, title] in savedFields" :key="name">
        <dt>{{ title }}</dt>
        <dd>{{ entity.identity?.[name] }}</dd>
      </div>
    </dl>
    <div v-if="update" class="workspace-buttons">
      <UButton
        ref="editButton" color="neutral" variant="outline" size="xl"
        icon="i-lucide-pencil" label="Edit" @click="editing = true"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { WorkspaceEntity, WorkspaceLogo } from '../../../../shared/entity'
import { contactFields, type IdentityFields } from '../../../../shared/identity'

const { entity, fields, logoPath, update } = defineProps<{
  label: string
  entity: WorkspaceEntity & { id: string }
  fields?: IdentityFields
  logoPath?: `/api/${string}`
  update?: (id: string, changes: Partial<WorkspaceEntity>, signal: AbortSignal) => Promise<unknown>
}>()
const savedFields = computed(() => Object.entries({ ...contactFields, ...fields })
  .filter(([name]) => entity.identity?.[name]))
const editing = ref(false)
const editButton = useTemplateRef('editButton')

function close() {
  editing.value = false
  nextTick(() => editButton.value?.$el.focus())
}

const request = new AbortController()
onScopeDispose(() => request.abort())
const { $firebaseFetch } = useNuxtApp()
const logo = shallowRef<WorkspaceLogo>()
const notice = ref('')

function setLogo(response: unknown) {
  const { revision, image } = response as WorkspaceLogo
  if (typeof revision !== 'string' || (image !== undefined && !image.startsWith('data:image/png;base64,'))) {
    throw new Error('Invalid logo response')
  }
  if (!request.signal.aborted) logo.value = { revision, image }
}

if (update && logoPath && $firebaseFetch) {
  $firebaseFetch(logoPath, { signal: request.signal }).then(setLogo).catch(cause => {
    notice.value = cause?.statusCode === 409 ? 'Existing artwork is read-only.' : 'Logo editing is unavailable.'
  })
}

async function saveLogo(file: File | null) {
  if (!logoPath || !logo.value) throw new Error('Logo editing is unavailable.')
  const path = `${logoPath}?revision=${encodeURIComponent(logo.value.revision)}` as const
  try {
    setLogo(await $firebaseFetch(path, {
      method: file ? 'POST' : 'DELETE', body: file ?? undefined, signal: request.signal,
    }))
    return true
  } catch (cause) {
    const code = cause instanceof Error && 'statusCode' in cause ? cause.statusCode : undefined
    if (code !== 404 && code !== 409 && code !== 503) throw cause
    logo.value = undefined
    notice.value = code === 409 ? 'The logo changed. Reload before editing it again.' : 'Logo editing is unavailable.'
    return false
  }
}
</script>
