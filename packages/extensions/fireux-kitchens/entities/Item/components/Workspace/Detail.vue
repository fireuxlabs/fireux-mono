<!-- packages/extensions/fireux-kitchens/entities/Item/components/Workspace/Detail.vue -->
<template>
  <section class="workspace-page item-detail">
    <div>
      <UButton :to="backTo" color="neutral" variant="ghost" size="xl" icon="i-lucide-arrow-left" label="Items" />
    </div>
    <UProgress v-if="status === 'pending'" aria-label="Loading item" />
    <UCard v-else-if="item?.id === id" class="record-card">
      <div class="workspace-page">
        <KitchenItemPill :item="item" />
        <h1 class="title">{{ item.name }}</h1>
        <FirePhoto v-if="item.image" :src="item.image" />
        <p v-if="item.description" class="item-description">{{ item.description }}</p>
        <USeparator />
        <div class="workspace-heading">
          <UModal title="Edit item" :dismissible="!form?.saving" :close="!form?.saving">
            <UButton color="neutral" size="xl" icon="i-lucide-pencil" label="Edit" />
            <template #body="{ close }">
              <KitchenItemForm ref="form" :item="item" :submit="update" @close="close()" />
            </template>
          </UModal>
          <UModal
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
      </div>
    </UCard>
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

const props = defineProps<{ kitchenId: string; id: string; backTo: RouteLocationRaw }>()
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
  max-inline-size: 42rem;
  margin-inline: auto;
  padding-block: calc(4 * var(--spacing));
}

.item-description {
  color: var(--ui-text-toned);
  white-space: pre-wrap;
  line-height: 1.6;
}
</style>
