<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Create.vue -->
<template>
  <div v-if="(list && kitchen) || canCreate" class="workspace-actions">
    <UButton label="Create Menu" icon="i-lucide-plus" color="neutral" @click="action = 'create'" />
    <UButton label="Upload Menu" icon="i-lucide-upload" variant="outline" color="neutral"
      @click="action = kitchen?.identity?.currency ? 'upload' : 'currency'" />
  </div>
  <UModal :open="!!action" :title="saved ? 'Menu ready' : action === 'create' ? 'New Menu' : 'Upload Menu'"
    :dismissible="canClose" :close="canClose" @update:open="!$event && close()">
    <template #body>
      <div v-if="saved && entityId" class="workspace-form">
        <p v-if="saved.existing" role="status">Already imported. Open the saved Menu below.</p>
        <UButton label="View Menu" block :to="destination(saved.id, entityId)" />
      </div>
      <KitchenMenuForm v-else-if="action === 'create'" :submit="createMenu" @close="close" />
      <KitchenCurrency v-else-if="action === 'currency'" orientation="vertical" label="Menu currency"
        @saved="action = 'upload'" />
      <KitchenMenuImport v-else-if="action === 'upload' && list && kitchen?.identity?.currency"
        :currency="kitchen.identity.currency" :submit="importMenu" @imported="saved = $event" />
      <UAlert v-else-if="action === 'upload' && error" color="error" title="Could not load Menus">
        <template #actions><UButton label="Try again" @click="refresh()" /></template>
      </UAlert>
      <UProgress v-else-if="action" aria-label="Preparing upload" />
    </template>
  </UModal>
</template>

<script setup lang="ts">
import type { Menu } from '../shared/menu.model'

const props = defineProps<{ destination: (menuId: string, kitchenId: string) => string }>()
const { user } = useAuth()
const { entityId } = useWorkspace()
const { menus, kitchen, canCreate, ensureKitchen } = useKitchenWorkspace()
const { create, importMenu, creating } = menus
const { data: list, error, refresh } = menus.read()
const action = ref<'create' | 'currency' | 'upload'>()
const saved = ref<{ id: string; existing?: boolean }>()
const canClose = computed(() => !creating.value && (action.value !== 'create' || !!saved.value))
let controller = new AbortController()
onScopeDispose(() => controller.abort())
watch([() => user.value?.uid, entityId], ([uid, id], [previous, priorId]) => {
  // The first successful provision fills an empty selection in this same dialog.
  if (uid === previous && !priorId && id && (action.value === 'create' || action.value === 'currency')) return
  controller.abort()
  controller = new AbortController()
  close()
}, { flush: 'sync' })

function close() {
  action.value = undefined
  if (saved.value && entityId.value) void refresh()
  saved.value = undefined
}

async function createMenu(fields: Pick<Menu, 'name' | 'description'>) {
  const { signal } = controller
  await ensureKitchen(signal)
  if (!list.value) await refresh()
  if (signal.aborted) return false
  const menu = await create(fields)
  if (signal.aborted) return false
  if (!menu || !entityId.value) throw new Error('Menu creation unavailable')
  // A navigation failure must never invite another POST for the saved draft.
  try {
    if (await navigateTo(props.destination(menu.id, entityId.value)) === undefined) return true
  } catch {
    // Fall back to the same View Menu action as an import.
  }
  if (!signal.aborted) saved.value = menu
  return false
}
</script>
