// packages/extensions/fireux-kitchens/app/Kitchen/records/Item/composables/useKitchenItem.ts
import { doc, getFirestore } from 'firebase/firestore'
import { useDocument, useFirebaseApp } from 'vuefire'
import { projectItem, type KitchenItemChanges } from '../../../../../shared/Kitchen/records/Item/item.model'
import { isItemRouteId, kitchenItemsPath } from './useKitchenItems'

export function useKitchenItem() {
  const kitchenId = useKitchenId()
  const collection = kitchenItemsPath(kitchenId)
  const { itemId } = useRoute().params
  const path = collection && isItemRouteId(itemId) ? `${collection}/${encodeURIComponent(itemId)}` as const : undefined
  const patch = useAuthPatch()
  const database = useRuntimeConfig().public.kitchenItemEmulatorDatabase

  if (import.meta.client && import.meta.dev && database) {
    const db = getFirestore(useFirebaseApp(), database)
    const { data: kitchen } = useKitchen()
    const record = useDocument(() =>
      kitchen.value?.id === kitchenId && isItemRouteId(kitchenId) && isItemRouteId(itemId)
        ? doc(db, 'kitchens', kitchenId, 'items', itemId)
        : null,
    { reset: true, maxRefDepth: 0 })

    const data = computed(() =>
      kitchen.value?.id === kitchenId && record.value && !record.error.value && isItemRouteId(itemId)
        ? { item: projectItem(itemId, record.value), source: 'items' as const }
        : undefined)

    function update(changes: KitchenItemChanges) {
      if (path && data.value) return patch(`${path}/update`, changes)
    }

    return { data, update }
  }

  const read = useAuthRead(path ? `${path}/detail` : undefined)

  function update(changes: KitchenItemChanges) {
    if (!collection || !path || read.data.value?.source !== 'items') return

    return patch(`${path}/update`, changes, async (signal) => {
      clearAuthRead(collection)
      await read.refresh({ dedupe: 'cancel', signal })
    })
  }

  return { data: read.data, update }
}
