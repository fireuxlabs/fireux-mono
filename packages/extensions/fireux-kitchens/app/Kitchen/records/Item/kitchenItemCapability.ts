// packages/extensions/fireux-kitchens/app/Kitchen/records/Item/kitchenItemCapability.ts
import type { Ref } from 'vue'
import { useKitchenCommand } from '../../kitchenCommand'
import type { KitchenItemChanges } from '../../../../shared/Kitchen/records/Item/item.model'

export type KitchenItemIdentityChanges = Pick<KitchenItemChanges, 'name' | 'description' | 'item_kind'>

export function kitchenItemCapability(
  kitchenId: string | undefined,
  kitchen: Readonly<Ref<{ id: string; editingAvailable: boolean } | null | undefined>>,
) {
  const scopedId = isItemRouteId(kitchenId) ? kitchenId : undefined
  const path = scopedId ? `/api/kitchen/${encodeURIComponent(scopedId)}/items` as const : undefined

  function useItemCollection() {
    const { run, pending: creating } = useKitchenCommand()
    const read = useAuthRead(path)
    const nuxtApp = useNuxtApp()

    function create(input: KitchenItemIdentityChanges) {
      if (!input.name || !path || !kitchen.value?.editingAvailable || kitchen.value.id !== scopedId) return

      return run(async (fetch, signal) => {
        const item = await fetch(`${path}/create`, {
          method: 'POST', body: input, retry: 0, signal,
        })
        if (signal.aborted) return
        await nuxtApp.runWithContext(async () => {
          clearAuthRead(path)
          await read.refresh({ dedupe: 'cancel', signal })
        })
        return signal.aborted ? undefined : item
      })
    }

    return { data: read.data, create, creating }
  }

  function readDetail(itemId?: string) {
    const scopedItemId = isItemRouteId(itemId) ? itemId : undefined
    const itemPath = path && scopedItemId ? `${path}/${encodeURIComponent(scopedItemId)}` as const : undefined
    const read = useAuthRead(itemPath ? `${itemPath}/detail` : undefined)
    const { run } = useKitchenCommand()
    const nuxtApp = useNuxtApp()

    function update(changes: KitchenItemIdentityChanges) {
      if (!path || !itemPath || read.data.value?.source !== 'items') return

      return run(async (fetch, signal) => {
        await fetch(`${itemPath}/update`, { method: 'PATCH', body: changes, signal })
        if (signal.aborted) return
        await nuxtApp.runWithContext(async () => {
          clearAuthRead(path)
          await read.refresh({ dedupe: 'cancel', signal })
        })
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
