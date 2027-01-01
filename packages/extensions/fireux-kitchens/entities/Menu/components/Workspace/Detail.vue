<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Workspace/Detail.vue -->
<template>
  <section class="workspace-page menu-detail">
    <div>
      <UButton :to="backTo" color="neutral" variant="ghost" size="xl" icon="i-lucide-arrow-left" label="Menus" />
    </div>
    <UProgress v-if="status === 'pending' && !menu" aria-label="Loading menu" />
    <template v-else-if="menu?.id === id">
      <header class="workspace-heading">
        <div class="record-summary">
          <h1>{{ menu.name }}</h1>
          <p v-if="menu.description">{{ menu.description }}</p>
          <div class="workspace-actions">
            <KitchenMenuPill :menu="menu" />
            <small v-if="menu.sourceFileCount">
              <UIcon name="i-lucide-paperclip" aria-hidden="true" />
              {{ menu.sourceFileCount }} source {{ menu.sourceFileCount === 1 ? 'file' : 'files' }}
            </small>
            <UBadge v-if="!editable" color="neutral" variant="outline" label="View only" />
          </div>
        </div>
        <div class="workspace-actions">
          <UModal title="Private preview" description="Only saved changes are shown." fullscreen>
            <UButton label="Preview" icon="i-lucide-eye" variant="outline" color="neutral" size="xl" :disabled="busy" />
            <template #body>
              <KitchenMenuCustomer v-if="preview" :menu="preview" />
              <UEmpty v-else title="Preview unavailable" description="Check the Kitchen, linked items and price currency." />
            </template>
          </UModal>
          <template v-if="editable">
            <UModal title="Add item" :dismissible="!busy" :close="!busy">
              <UButton color="neutral" size="xl" icon="i-lucide-plus" label="Add item" :disabled="busy || sections?.dirty" />
              <template #body="{ close }">
                <KitchenMenuItemPicker :kitchen-id="kitchenId" :menu="menu" :save="compose" @close="close()" />
              </template>
            </UModal>
            <UModal title="Edit menu" :dismissible="!form?.saving" :close="!form?.saving">
              <UButton color="neutral" size="xl" icon="i-lucide-pencil" variant="ghost" aria-label="Edit menu" :disabled="busy || sections?.dirty" />
              <template #body="{ close }">
                <KitchenMenuForm ref="form" :value="menu" :submit="update" @close="close()" />
              </template>
            </UModal>
            <UModal
              v-if="canDelete"
              title="Delete menu?"
              :description="`This permanently removes “${menu.name}” from this kitchen.`"
              :dismissible="!deleting"
              :close="!deleting"
              @update:open="failure = ''"
            >
              <UButton color="error" variant="ghost" size="xl" icon="i-lucide-trash-2" label="Delete" />
              <template #body="{ close }">
                <div class="workspace-form">
                  <UAlert v-if="failure" color="error" :title="failure" />
                  <div class="workspace-actions">
                    <UButton color="neutral" variant="outline" size="xl" label="Cancel" :disabled="deleting" @click="close()" />
                    <UButton color="error" size="xl" label="Delete menu" :loading="deleting" @click="remove" />
                  </div>
                </div>
              </template>
            </UModal>
          </template>
        </div>
      </header>
      <UAlert v-if="editFailure" color="error" :title="editFailure" />
      <KitchenMenuSections ref="sections" studio :menu="menu" :busy="busy" :save="editable ? compose : undefined" />
    </template>
    <UEmpty v-else-if="!isFirestoreDocumentId(id) || error?.statusCode === 404" title="Menu not found in this kitchen" />
    <UEmpty v-else-if="error?.statusCode === 503" title="Menus are unavailable here" />
    <UAlert v-else-if="error" color="neutral" title="Could not load this menu.">
      <template #actions><UButton color="neutral" label="Try again" @click="refresh()" /></template>
    </UAlert>
  </section>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import { customerRows } from '../../shared/sections'
import type { MenuComposition } from '../../shared/menu.command'
import type { MenuRead, MenuUpdate } from '../../shared/menu.model'

const { auth } = useAuth()
const writable = !!auth?.emulatorConfig
const props = defineProps<{ kitchenId: string; id: string; backTo: RouteLocationRaw }>()
const collection = useMenu(() => props.kitchenId)
const { data: menu, status, error, refresh } = collection.read(() => props.id)
const identity = inject<ReturnType<typeof useWorkspaceIdentity>>('workspaceIdentity')?.identity
const editable = computed(() => writable && menu.value?.draft)
const preview = computed(() => {
  const saved = menu.value
  const kitchen = identity?.value?.name
  if (!saved || !kitchen) return
  const { name, description, theme, currency, catalogue } = saved
  const sources = new Map(catalogue.map(item => [item.id, item]))
  const items = customerRows(saved, id => sources.get(id), currency)
  if (items) return { kitchen, name, description, theme, currency, items }
})
const form = useTemplateRef('form')
const sections = useTemplateRef('sections')
const canDelete = computed(() => writable && menu.value?.id === props.id && menu.value.draft
  && !menu.value.sourceFileCount && menu.value.itemCount === 0 && menu.value.sectionCount === 0)
const composing = ref(false)
const editFailure = ref('')
const deleting = ref(false)
const busy = computed(() => composing.value || deleting.value || status.value === 'pending')
const failure = ref('')
const request = new AbortController()
onScopeDispose(() => request.abort())

async function compose(command: MenuComposition) {
  if (!writable || busy.value || form.value?.saving || menu.value?.id !== props.id || !menu.value.draft) return false
  composing.value = true
  editFailure.value = ''
  try {
    await collection.update(props.id, command, request.signal)
    return !request.signal.aborted
  } catch (cause) {
    if (request.signal.aborted) return false
    const code = cause instanceof Error && 'statusCode' in cause ? cause.statusCode : undefined
    if (code === 404) void refresh()
    editFailure.value = code === 503 ? 'Menu editing is unavailable on this connection.'
      : code === 409 ? 'The Menu changed. Reload before editing again.'
        : 'Could not update this Menu. Please try again.'
    return false
  } finally {
    composing.value = false
  }
}

async function update(fields: Pick<MenuRead, 'name' | 'description'>, signal: AbortSignal) {
  const current = menu.value
  if (current?.id !== props.id) return false
  const changes: MenuUpdate = {}
  if (fields.name !== current.name.trim()) changes.name = fields.name
  if (fields.description !== current.description.trim()) changes.description = fields.description
  if (!Object.keys(changes).length) return true

  await collection.update(props.id, changes, signal).catch(cause => {
    if (!signal.aborted && cause?.statusCode === 404) void refresh()
    throw cause
  })
  return true
}

async function remove() {
  if (busy.value || !canDelete.value) return
  deleting.value = true
  try {
    await collection.delete(props.id, request.signal)
    if (!request.signal.aborted) await navigateTo(props.backTo, { replace: true })
  } catch (cause) {
    if (request.signal.aborted) return
    const statusCode = cause instanceof Error && 'statusCode' in cause ? cause.statusCode : undefined
    if (statusCode === 404) void refresh()
    failure.value = statusCode === 409
      ? 'Only empty, unlinked drafts in a kitchen with one participant can be deleted.'
      : 'Could not delete this menu. Please try again.'
    deleting.value = false
  }
}
</script>

<style scoped>
.menu-detail {
  max-inline-size: 68rem;
  margin-inline: auto;
  gap: 1.25rem;
  padding-block: .5rem 2rem;
}
header { align-items: start; }
.record-summary { display: grid; gap: .625rem; min-width: 0; }
h1 { font-weight: 650; color: var(--ui-text-highlighted); }
small { display: flex; align-items: center; gap: .375rem; color: var(--ui-text-toned); }
header p { color: var(--ui-text-toned); white-space: pre-wrap; line-height: 1.6; }
header button { min-height: 2.75rem; }
</style>
