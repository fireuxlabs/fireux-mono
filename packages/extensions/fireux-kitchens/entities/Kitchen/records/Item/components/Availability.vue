<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Availability.vue -->
<template>
  <USwitch
    :model-value="item.available"
    :label="item.available ? 'Available' : 'Sold out'"
    :aria-label="`Availability of ${item.name} on all Menus`"
    :loading="!!request"
    size="lg"
    @update:model-value="change"
  />
</template>

<script setup lang="ts">
import type { KitchenItem } from '../shared/item.model'

const { item, save } = defineProps<{
  item: KitchenItem
  save: (available: boolean, signal: AbortSignal) => Promise<void>
}>()
const toast = useToast()
const request = shallowRef<AbortController>()
onScopeDispose(() => request.value?.abort())

async function change(available: boolean) {
  if (request.value) return
  const controller = new AbortController()
  request.value = controller
  try {
    await save(available, controller.signal)
  } catch {
    if (!controller.signal.aborted) {
      toast.add({ title: `Could not change availability for ${item.name}. Try again.`, color: 'error' })
    }
  } finally {
    request.value = undefined
  }
}
</script>
