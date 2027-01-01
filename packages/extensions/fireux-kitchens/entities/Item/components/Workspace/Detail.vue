<!-- packages/extensions/fireux-kitchens/entities/Item/components/Workspace/Detail.vue -->
<template>
  <section class="workspace-page item-detail">
    <div>
      <UButton :to="backTo" color="neutral" variant="ghost" size="xl" icon="i-lucide-arrow-left" label="Items" />
    </div>
    <UProgress v-if="status === 'pending'" aria-label="Loading item" />
    <KitchenItemSummary v-else-if="item?.id === id" :item="item" class="record-card">
      <section class="appearances">
        <h2>Appears on</h2>
        <div v-if="item.appearsOn.length" class="workspace-actions">
          <UButton v-for="menu in item.appearsOn" :key="menu.id" :to="menuTo(menu.id)" :prefetch="false"
            color="neutral" variant="outline" size="lg" trailing-icon="i-lucide-arrow-up-right">
            {{ menu.name }}
          </UButton>
        </div>
        <p v-else>No menus yet</p>
        <p v-if="writable && item.appearsOn.length">Remove this item from all menus before deleting it.</p>
      </section>
      <div v-if="writable" class="workspace-heading">
        <UModal title="Edit item" :dismissible="!form?.saving" :close="!form?.saving">
          <UButton color="neutral" size="xl" icon="i-lucide-pencil" label="Edit" />
          <template #body="{ close }">
            <KitchenItemForm ref="form" :item="item" :submit="update" @close="close()" />
          </template>
        </UModal>
        <p v-if="!item.appearsOn.length && item.imageRevision">Remove the photo before deleting this item.</p>
        <UModal
          v-if="!item.appearsOn.length && !item.imageRevision"
          title="Delete item?"
          :description="`This permanently removes “${item.name}” from this kitchen.`"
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
                <UButton color="error" size="xl" label="Delete item" :loading="deleting" @click="remove" />
              </div>
            </div>
          </template>
        </UModal>
      </div>
    </KitchenItemSummary>
    <UEmpty v-else-if="!isFirestoreDocumentId(id) || error?.statusCode === 404" title="Item not found in this kitchen" />
    <UEmpty v-else-if="error?.statusCode === 503" title="Items are unavailable here" />
    <UAlert v-else-if="error" color="neutral" title="Could not load this item.">
      <template #actions><UButton color="neutral" label="Try again" @click="refresh()" /></template>
    </UAlert>
  </section>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import type { ItemUpdate } from '../../shared/item.model'

const { auth } = useAuth()
const writable = !!auth?.emulatorConfig
const props = defineProps<{
  kitchenId: string
  id: string
  backTo: RouteLocationRaw
  menuTo: (id: string) => RouteLocationRaw
}>()
const catalogue = useItem(() => props.kitchenId)
const { data: item, status, error, refresh } = catalogue.read(() => props.id)
const form = useTemplateRef('form')
const deleting = ref(false)
const failure = ref('')
const request = new AbortController()
onScopeDispose(() => request.abort())

function update(changes: ItemUpdate, signal: AbortSignal) {
  return catalogue.update(props.id, changes, signal).catch(cause => {
    if (!signal.aborted && cause?.statusCode === 404) void refresh()
    throw cause
  })
}

async function remove() {
  if (deleting.value || item.value?.id !== props.id) return
  deleting.value = true
  try {
    await catalogue.delete(props.id, request.signal)
    if (!request.signal.aborted) await navigateTo(props.backTo, { replace: true })
  } catch (cause) {
    if (request.signal.aborted) return
    const statusCode = cause instanceof Error && 'statusCode' in cause ? cause.statusCode : undefined
    if (statusCode === 404) void refresh()
    failure.value = statusCode === 409
      ? 'Only unlinked items in a kitchen with one participant can be deleted.'
      : 'Could not delete this item. Please try again.'
    deleting.value = false
  }
}
</script>

<style scoped>
.item-detail {
  max-inline-size: 52rem;
  margin-inline: auto;
  padding-block: calc(4 * var(--spacing));
}

.appearances { display: grid; gap: .5rem; min-width: 0; }
.appearances h2 { font-size: var(--text-sm); font-weight: 600; }
.appearances p { color: var(--ui-text-toned); }
.appearances a { min-height: 2.75rem; white-space: normal; text-align: start; }

.workspace-heading {
  width: 100%;
  padding-top: 1rem;
  border-top: 1px solid var(--ui-border);
}
.workspace-heading button { min-height: 2.75rem; }
</style>
