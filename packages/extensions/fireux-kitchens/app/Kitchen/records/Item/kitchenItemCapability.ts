// packages/extensions/fireux-kitchens/app/Kitchen/records/Item/kitchenItemCapability.ts
import type { KitchenItemChanges } from '../../../../shared/Kitchen/records/Item/item.model'

export type KitchenItemIdentityChanges = Pick<KitchenItemChanges, 'name' | 'description' | 'item_kind'>

export function kitchenItemCapability(kitchenId?: string) {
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
    return { data: read.data }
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
    return { data: read.data }
  }

  return { collection: useItemCollection, detail: readDetail }
}

function isItemRouteId(value: unknown): value is string {
  return typeof value === 'string' && Boolean(value) &&
    value === value.trim() && value !== '.' && value !== '..' && !value.includes('/')
}
