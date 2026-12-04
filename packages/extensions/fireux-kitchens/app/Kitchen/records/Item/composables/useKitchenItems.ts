// packages/extensions/fireux-kitchens/app/Kitchen/records/Item/composables/useKitchenItems.ts
import { collection, getFirestore, limit, query } from 'firebase/firestore'
import { useCollection, useFirebaseApp } from 'vuefire'
import { projectItem } from '../../../../../shared/Kitchen/records/Item/item.model'

export function useKitchenItems() {
  const kitchenId = useKitchenId()
  const database = useRuntimeConfig().public.kitchenItemEmulatorDatabase

  if (import.meta.client && import.meta.dev && database) {
    const db = getFirestore(useFirebaseApp(), database)
    const { data: kitchen } = useKitchen()
    const records = useCollection(() =>
      kitchen.value?.id === kitchenId && isItemRouteId(kitchenId)
        ? query(collection(db, 'kitchens', kitchenId, 'items'), limit(51))
        : null,
    { reset: true, maxRefDepth: 0 })

    const data = computed(() => {
      if (!kitchen.value || kitchen.value.id !== kitchenId || records.error.value) return
      return {
        rows: records.value.slice(0, 50).map(record => projectItem(record.id, record)),
        truncated: records.value.length > 50,
        source: 'items' as const,
      }
    })

    return { data }
  }

  return useAuthRead(kitchenItemsPath(kitchenId))
}

export function kitchenItemsPath(kitchenId: unknown) {
  if (isItemRouteId(kitchenId)) return `/api/kitchen/${encodeURIComponent(kitchenId)}/items` as const
}

export function isItemRouteId(value: unknown): value is string {
  return typeof value === 'string' && Boolean(value) &&
    value === value.trim() && value !== '.' && value !== '..' && !value.includes('/')
}
