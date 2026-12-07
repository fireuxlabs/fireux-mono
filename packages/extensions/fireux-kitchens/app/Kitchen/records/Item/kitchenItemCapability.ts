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
  const path = `/api/kitchen/${encodeURIComponent(scopedId ?? '')}/items` as const

  function useItemCollection() {
    const nuxtApp = useNuxtApp()
    const session = useAuth()
    const uid = session?.accountId.value
    const read = useFetch(path, {
      $fetch: nuxtApp.$firebaseFetch,
      key: `${uid ?? ''}:${path}`,
      server: false,
      serialize: false,
      enabled: () => Boolean(scopedId && uid && uid === session?.accountId.value),
      watch: false,
      dedupe: 'defer',
    })
    const { run, pending: creating } = useKitchenCommand()

    function create(input: KitchenItemIdentityChanges) {
      if (!input.name || !scopedId || !kitchen.value?.editingAvailable || kitchen.value.id !== scopedId) return

      return run(async (fetch, signal) => {
        const item = await fetch(`${path}/create`, {
          method: 'POST', body: input, retry: 0, signal,
        })
        if (signal.aborted) return
        await nuxtApp.runWithContext(async () => {
          read.clear()
          await read.refresh({ dedupe: 'cancel', signal })
        })
        return signal.aborted ? undefined : item
      })
    }

    return { data: read.data, create, creating }
  }

  function readDetail(itemId?: string) {
    const scopedItemId = isItemRouteId(itemId) ? itemId : undefined
    const nuxtApp = useNuxtApp()
    const session = useAuth()
    const uid = session?.accountId.value
    const itemPath = `${path}/${encodeURIComponent(scopedItemId ?? '')}` as const
    const endpoint = `${itemPath}/detail` as const
    const read = useFetch(endpoint, {
      $fetch: nuxtApp.$firebaseFetch,
      key: `${uid ?? ''}:${endpoint}`,
      server: false,
      serialize: false,
      enabled: () => Boolean(scopedId && scopedItemId && uid && uid === session?.accountId.value),
      watch: false,
      dedupe: 'defer',
    })
    const { run } = useKitchenCommand()

    function update(changes: KitchenItemIdentityChanges) {
      if (!scopedId || !scopedItemId || read.data.value?.source !== 'items') return

      return run(async (fetch, signal) => {
        await fetch(`${itemPath}/update`, { method: 'PATCH', body: changes, signal })
        if (signal.aborted) return
        await nuxtApp.runWithContext(async () => {
          clearNuxtData(`${uid ?? ''}:${path}`)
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
