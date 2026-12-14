<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Items.vue -->
<template>
  <section class="menu-detail-section">
    <UPageBody>
      <h3 class="title title--editorial">Items</h3>
      <UAlert
        v-if="catalogueError"
        color="error"
        title="Could not load Kitchen Items."
      />
      <UButton
        v-else-if="catalogue && !catalogue.length"
        to="/workspace/menus/items"
        label="Create your first Item"
      />
      <UFormField v-else label="Kitchen Item">
        <USelectMenu
          v-model="selectedId"
          :items="choices"
          value-key="value"
          placeholder="Select a Kitchen Item"
          :disabled="busy || !choices.length"
        />
      </UFormField>
      <UButton
        label="Add Item"
        :disabled="busy || !selectedId || !!catalogueError"
        @click="addItem"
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
          <UCard>
            <template #header>
              <strong>{{
                itemNames.get(placement.item_id) ?? 'Unavailable Item'
              }}</strong>
            </template>
            <UFieldGroup>
              <UButton
                aria-label="Move up"
                icon="i-lucide-arrow-up"
                variant="soft"
                :disabled="busy || index === 0"
                @click="
                  save({
                    action: 'move',
                    itemId: placement.item_id,
                    direction: 'up',
                  })
                "
              />
              <UButton
                aria-label="Move down"
                icon="i-lucide-arrow-down"
                variant="soft"
                :disabled="busy || index === placements.length - 1"
                @click="
                  save({
                    action: 'move',
                    itemId: placement.item_id,
                    direction: 'down',
                  })
                "
              />
              <UButton
                label="Remove"
                icon="i-lucide-x"
                color="neutral"
                :disabled="busy"
                @click="removeItem(placement.item_id)"
              />
            </UFieldGroup>
            <template #footer>
              <UFormField
                :label="`Price for ${itemNames.get(placement.item_id) ?? placement.item_id}`"
              >
                <UInput
                  :model-value="
                    prices[placement.item_id] ??
                    placement.price?.toString() ??
                    ''
                  "
                  inputmode="decimal"
                  :placeholder="kitchen?.currency"
                  :disabled="busy"
                  @update:model-value="prices[placement.item_id] = $event"
                />
              </UFormField>
              <UFieldGroup>
                <UButton
                  label="Set price"
                  :disabled="
                    busy ||
                    !kitchen?.currency ||
                    !prices[placement.item_id]?.trim()
                  "
                  @click="setPrice(placement.item_id)"
                />
                <UButton
                  label="Clear price"
                  color="neutral"
                  :disabled="busy || placement.price === undefined"
                  @click="clearPrice(placement.item_id)"
                />
              </UFieldGroup>
            </template>
          </UCard>
        </li>
      </ol>
    </UPageBody>
  </section>
</template>

<script setup lang="ts">
import { isItemPrice } from 'fireux-core/item'
import type { MenuChanges, MenuPlacement } from '../server/menu.model'

const props = defineProps<{
  placements: MenuPlacement[]
  busy: boolean
  update: (changes: MenuChanges, signal?: AbortSignal) => Promise<void>
}>()

const { kitchenId, kitchen: { data: kitchen } } = useKitchenWorkspace()
const { data: catalogue, error: catalogueError } = useKitchenItemCollection(kitchenId)
const toast = useToast()
const selectedId = ref<string>()
const error = ref('')
const prices = reactive<Record<string, string>>({})
const itemNames = computed(
  () => new Map(catalogue.value?.map((item) => [item.id, item.name]))
)
const choices = computed(() => {
  const placed = new Set(props.placements.map((item) => item.item_id))
  return (catalogue.value ?? [])
    .filter((item) => !placed.has(item.id))
    .map((item) => ({ label: item.name, value: item.id }))
})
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

async function addItem() {
  if (
    selectedId.value &&
    (await save({ action: 'add', itemId: selectedId.value }))
  )
    selectedId.value = undefined
}

async function removeItem(itemId: string) {
  if (await save({ action: 'remove', itemId })) delete prices[itemId]
}

async function setPrice(itemId: string) {
  const value = prices[itemId]?.trim()
  const price = value ? Number(value.replace(',', '.')) : NaN
  if (!isItemPrice(price)) {
    error.value = 'Enter a non-negative price with up to two decimals.'
    return
  }
  if (await save({ action: 'price', itemId, price })) delete prices[itemId]
}

async function clearPrice(itemId: string) {
  if (await save({ action: 'price', itemId, price: null }))
    delete prices[itemId]
}
</script>
