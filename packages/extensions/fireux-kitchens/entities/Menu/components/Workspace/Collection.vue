<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Workspace/Collection.vue -->
<template>
  <section class="workspace-page">
    <UPageHeader class="record-heading" title="Menus">
      <template v-if="menus || form?.saving" #links>
        <UModal title="New menu" :dismissible="!form?.saving" :close="!form?.saving">
          <UButton color="neutral" size="xl" icon="i-lucide-plus" label="New menu" />
          <template #body="{ close }">
            <KitchenMenuForm ref="form" :submit="create" @close="close()" />
          </template>
        </UModal>
      </template>
    </UPageHeader>
    <UProgress v-if="status === 'pending'" aria-label="Loading menus" />
    <UEmpty v-else-if="error?.statusCode === 503" title="Menus are unavailable here" />
    <UAlert v-else-if="error" color="neutral" title="Could not load menus for this kitchen.">
      <template #actions>
        <UButton color="neutral" label="Try again" @click="refresh()" />
      </template>
    </UAlert>
    <UPageGrid v-else-if="menus?.length">
      <KitchenMenuCell v-for="menu in menus" :key="menu.id" :menu="menu" :kitchen-id="kitchenId" :to="menuTo(menu.id)" />
    </UPageGrid>
    <UEmpty v-else-if="menus" icon="i-lucide-book-open" title="No menus yet" description="Create an unpublished menu for this kitchen." />
  </section>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import type { MenuCreate } from '../../shared/menu.model'

const props = defineProps<{ kitchenId: string; menuTo: (id: string) => RouteLocationRaw }>()
const collection = useMenu(() => props.kitchenId)
const { data: menus, status, error, refresh } = collection.read()
const form = useTemplateRef('form')

async function create(input: MenuCreate, signal: AbortSignal) {
  const saved = await collection.create(input, signal).catch(cause => {
    if (!signal.aborted && cause?.statusCode === 404) void refresh()
    throw cause
  })
  if (!signal.aborted) await navigateTo(props.menuTo(saved.id))
  return true
}
</script>
