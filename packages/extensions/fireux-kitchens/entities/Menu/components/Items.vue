<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Items.vue -->
<template>
  <section class="menu-detail-section">
    <UPageBody>
      <h3 class="title">Items</h3>
      <p v-if="automatic">Items appear here automatically by category.</p>
      <KitchenMenuItemPicker
        v-else
        :catalogue="catalogue"
        :failed="catalogueFailed"
        :placements="placements"
        :busy="busy"
        :save="save"
      />
      <UAlert v-if="error" color="error" :title="error" />
      <p v-if="!placements.length">No Items on this Menu yet.</p>
      <UButton
        v-if="catalogue && kitchen && !kitchen.currency"
        to="/workspace/identity"
        variant="link"
        label="Set Kitchen currency to price Items"
      />
      <ol v-if="placements.length">
        <li v-for="(placement, index) in placements" :key="placement.item_id">
          <KitchenMenuPlacement
            :placement="placement"
            :automatic="automatic"
            :name="itemNames.get(placement.item_id)"
            :first="index === 0"
            :last="index === placements.length - 1"
            :currency="kitchen?.currency"
            :busy="busy"
            :save="save"
          />
        </li>
      </ol>
    </UPageBody>
  </section>
</template>

<script setup lang="ts">
import type { KitchenItem } from '../../Kitchen/records/Item/shared/item.model'
import type { MenuChanges, MenuPlacement } from '../server/menu.model'

const props = defineProps<{
  automatic: boolean
  catalogue?: KitchenItem[]
  catalogueFailed: boolean
  placements: MenuPlacement[]
  busy: boolean
  update: (changes: MenuChanges, signal?: AbortSignal) => Promise<void>
}>()

const { kitchenDetail: { data: kitchen } } = useKitchenWorkspace()
const toast = useToast()
const error = ref('')
const itemNames = computed(() => new Map(props.catalogue?.map(item => [item.id, item.name])))
let request: AbortController | undefined

onScopeDispose(() => request?.abort())

async function save(changes: MenuChanges) {
  if (props.busy || request) return false
  const controller = new AbortController()
  request = controller
  error.value = ''
  try {
    await props.update(changes, controller.signal)
    if (!controller.signal.aborted)
      toast.add({ title: 'Menu saved', duration: 1800 })
    return !controller.signal.aborted
  } catch (cause) {
    if (!controller.signal.aborted) {
      const response = cause as { statusCode?: number; statusMessage?: string }
      error.value =
        ([400, 409].includes(response.statusCode ?? 0) &&
          response.statusMessage) ||
        'Could not save the Menu placement.'
    }
    return false
  } finally {
    request = undefined
  }
}
</script>
