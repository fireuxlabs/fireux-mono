<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Workspace/Detail.vue -->
<template>
  <section class="workspace-page menu-detail">
    <div>
      <UButton :to="backTo" color="neutral" variant="ghost" size="xl" icon="i-lucide-arrow-left" label="Menus" />
    </div>
    <UProgress v-if="status === 'pending'" aria-label="Loading menu" />
    <UCard v-else-if="menu?.id === id" class="record-card">
      <div class="workspace-page">
        <KitchenMenuPill :menu="menu" />
        <h1 class="title">{{ menu.name }}</h1>
        <p v-if="menu.description" class="menu-description">{{ menu.description }}</p>
        <USeparator />
        <div class="workspace-heading">
          <UModal title="Edit menu" :dismissible="!form?.saving" :close="!form?.saving">
            <UButton color="neutral" size="xl" icon="i-lucide-pencil" label="Edit" />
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
        </div>
      </div>
    </UCard>
    <UEmpty v-else-if="!isFirestoreDocumentId(id) || error?.statusCode === 404" title="Menu not found in this kitchen" />
    <UEmpty v-else-if="error?.statusCode === 503" title="Menus are unavailable here" />
    <UAlert v-else-if="error" color="neutral" title="Could not load this menu.">
      <template #actions><UButton color="neutral" label="Try again" @click="refresh()" /></template>
    </UAlert>
  </section>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import type { MenuRead, MenuUpdate } from '../../shared/menu.model'

const props = defineProps<{ kitchenId: string; id: string; backTo: RouteLocationRaw }>()
const collection = useMenu(() => props.kitchenId)
const { data: menu, status, error, refresh } = collection.read(() => props.id)
const form = useTemplateRef('form')
const canDelete = computed(() => menu.value?.id === props.id && !menu.value.published
  && menu.value.itemCount === 0 && menu.value.sectionCount === 0)
const deleting = ref(false)
const failure = ref('')
const request = new AbortController()
onScopeDispose(() => request.abort())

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
  if (deleting.value || !canDelete.value) return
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
  max-inline-size: 42rem;
  margin-inline: auto;
  padding-block: calc(4 * var(--spacing));
}

.menu-description {
  color: var(--ui-text-toned);
  white-space: pre-wrap;
  line-height: 1.6;
}
</style>
