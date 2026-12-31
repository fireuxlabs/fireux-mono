<!-- packages/extensions/fireux-kitchens/entities/Item/components/Workspace/Collection.vue -->
<template>
  <section class="workspace-page">
    <UPageHeader class="record-heading" title="Items">
      <template v-if="items || form?.saving" #links>
        <UModal title="New item" :dismissible="!form?.saving" :close="!form?.saving">
          <UButton color="neutral" size="xl" icon="i-lucide-plus" label="New item" />
          <template #body="{ close }">
            <KitchenItemForm ref="form" :submit="create" @close="close()" />
          </template>
        </UModal>
      </template>
    </UPageHeader>
    <UProgress v-if="status === 'pending'" aria-label="Loading items" />
    <UEmpty v-else-if="error?.statusCode === 503" title="Items are unavailable here" />
    <UAlert v-else-if="error" color="neutral" title="Could not load items for this kitchen.">
      <template #actions>
        <UButton color="neutral" label="Try again" @click="refresh()" />
      </template>
    </UAlert>
    <UPageGrid v-else-if="items?.length">
      <KitchenItemCell v-for="item in items" :key="item.id" :item="item" :kitchen-id="kitchenId" :to="itemTo(item.id)" />
    </UPageGrid>
    <UEmpty v-else-if="items" icon="i-lucide-utensils" title="No items yet" description="Add your first item to this kitchen’s catalogue." />
  </section>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import type { ItemCreate } from '../../shared/item.model'

const props = defineProps<{ kitchenId: string; itemTo: (id: string) => RouteLocationRaw }>()
const catalogue = useItem(() => props.kitchenId)
const { data: items, status, error, refresh } = catalogue.read()
const form = useTemplateRef('form')

async function create(input: ItemCreate, signal: AbortSignal) {
  const saved = await catalogue.create(input, signal).catch(cause => {
    if (!signal.aborted && cause?.statusCode === 404) void refresh()
    throw cause
  })
  if (!signal.aborted) await navigateTo(props.itemTo(saved.id))
}
</script>
