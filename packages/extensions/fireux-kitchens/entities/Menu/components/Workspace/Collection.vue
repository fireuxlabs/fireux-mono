<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Workspace/Collection.vue -->
<template>
  <KitchenMenuWorkspaceList
    :kitchen-id="kitchenId"
    :menus="status === 'success' ? menus : undefined"
    :menu-to="menuTo"
  >
    <template v-if="writable && (menus || form?.saving || importing)" #actions>
      <UModal title="New menu" :dismissible="!form?.saving" :close="!form?.saving">
        <UButton color="neutral" size="xl" icon="i-lucide-plus" label="New menu" />
        <template #body="{ close }">
          <KitchenMenuForm ref="form" :submit="create" @close="close()" />
        </template>
      </UModal>
      <UModal v-model:open="importing" title="Import menu">
        <UButton color="neutral" variant="outline" size="xl" icon="i-lucide-upload" label="Import menu" />
        <template #body="{ close }">
          <WorkspaceCurrency v-slot="{ currency }" :entity-id="kitchenId">
            <KitchenMenuImport :currency="currency" :submit="create" @close="close()" />
          </WorkspaceCurrency>
        </template>
      </UModal>
    </template>
    <UProgress v-if="status === 'pending'" aria-label="Loading menus" />
    <UEmpty v-else-if="error?.statusCode === 503" title="Menus are unavailable here" />
    <UAlert v-else-if="error" color="neutral" title="Could not load menus for this kitchen.">
      <template #actions>
        <UButton color="neutral" label="Try again" @click="refresh()" />
      </template>
    </UAlert>
    <UEmpty v-else-if="menus" icon="i-lucide-book-open" title="No menus yet"
      :description="writable ? 'Create an unpublished menu for this kitchen.' : undefined" />
  </KitchenMenuWorkspaceList>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import type { MenuImport } from '../../shared/import'
import type { MenuCreate } from '../../shared/menu.model'

const { auth } = useAuth()
const writable = !!auth?.emulatorConfig
const props = defineProps<{ kitchenId: string; menuTo: (id: string) => RouteLocationRaw }>()
const collection = useMenu(() => props.kitchenId)
const { data: menus, status, error, refresh } = collection.read()
const form = useTemplateRef('form')
const importing = ref(false)

async function create(input: MenuCreate | MenuImport, signal: AbortSignal) {
  const saved = await collection.create(input, signal).catch(cause => {
    if (!signal.aborted && cause?.statusCode === 404) void refresh()
    throw cause
  })
  if (!signal.aborted) await navigateTo(props.menuTo(saved.id))
  return true
}
</script>
