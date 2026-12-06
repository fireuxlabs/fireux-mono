// packages/extensions/fireux-kitchens/app/Kitchen/records/Item/kitchenItemCapability.ts
import { collection, doc, getFirestore, limit, query } from 'firebase/firestore'
import type { Ref } from 'vue'
import { useCollection, useDocument, useFirebaseApp } from 'vuefire'
import { useKitchenCommand } from '../../kitchenCommand'
import { projectItem, type KitchenItemChanges } from '../../../../shared/Kitchen/records/Item/item.model'

export type KitchenItemIdentityChanges = Pick<KitchenItemChanges, 'name' | 'description' | 'item_kind'>

export function kitchenItemCapability(
  kitchenId: string | undefined,
  kitchen: Readonly<Ref<{ id: string; editingAvailable: boolean } | null | undefined>>,
) {
  const scopedId = isItemRouteId(kitchenId) ? kitchenId : undefined
  const path = scopedId ? `/api/kitchen/${encodeURIComponent(scopedId)}/items` as const : undefined

  function useItemCollection() {
    const { run, pending: creating } = useKitchenCommand()
    const read = readCollection()
    const nuxtApp = useNuxtApp()

    function create(input: KitchenItemIdentityChanges) {
      if (!input.name || !path || !kitchen.value?.editingAvailable || kitchen.value.id !== scopedId) return

      return run(async (token, signal) => {
        const item = await $fetch(`${path}/create`, {
          method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: input, retry: 0, signal,
        })
        if (signal.aborted) return
        await nuxtApp.runWithContext(async () => {
          clearAuthRead(path)
          await read.refresh?.({ dedupe: 'cancel', signal })
        })
        return signal.aborted ? undefined : item
      })
    }

    return { data: read.data, create, creating }
  }

  function readCollection() {
    const database = useRuntimeConfig().public.kitchenItemEmulatorDatabase
    if (import.meta.client && import.meta.dev && database) {
      const db = getFirestore(useFirebaseApp(), database)
      const records = useCollection(() => scopedId && kitchen.value?.id === scopedId
        ? query(collection(db, 'kitchens', scopedId, 'items'), limit(51))
        : null,
      { reset: true, maxRefDepth: 0 })

      const data = computed(() => {
        if (!kitchen.value || kitchen.value.id !== scopedId || records.error.value) return
        return {
          rows: records.value.slice(0, 50).map(record => projectItem(record.id, record)),
          truncated: records.value.length > 50,
          source: 'items' as const,
        }
      })

      return { data, refresh: undefined }
    }

    return useAuthRead(path)
  }

  function readDetail(itemId?: string) {
    const scopedItemId = isItemRouteId(itemId) ? itemId : undefined
    const itemPath = path && scopedItemId ? `${path}/${encodeURIComponent(scopedItemId)}` as const : undefined
    const patch = useAuthPatch()
    const database = useRuntimeConfig().public.kitchenItemEmulatorDatabase
    if (import.meta.client && import.meta.dev && database) {
      const db = getFirestore(useFirebaseApp(), database)
      const record = useDocument(() => scopedId && scopedItemId && kitchen.value?.id === scopedId
        ? doc(db, 'kitchens', scopedId, 'items', scopedItemId)
        : null,
      { reset: true, maxRefDepth: 0 })

      const data = computed(() =>
        scopedItemId && kitchen.value && kitchen.value.id === scopedId && record.value && !record.error.value
          ? { item: projectItem(scopedItemId, record.value), source: 'items' as const }
          : undefined)

      function update(changes: KitchenItemIdentityChanges) {
        if (itemPath && data.value) return patch(`${itemPath}/update`, changes)
      }

      return { data, update }
    }

    const read = useAuthRead(itemPath ? `${itemPath}/detail` : undefined)

    function update(changes: KitchenItemIdentityChanges) {
      if (!path || !itemPath || read.data.value?.source !== 'items') return

      return patch(`${itemPath}/update`, changes, async (signal) => {
        clearAuthRead(path)
        await read.refresh({ dedupe: 'cancel', signal })
      })
    }

    return { data: read.data, update }
  }

  return { collection: useItemCollection, detail: readDetail }
}

function isItemRouteId(value: unknown): value is string {
  return typeof value === 'string' && Boolean(value) &&
    value === value.trim() && value !== '.' && value !== '..' && !value.includes('/')
}
