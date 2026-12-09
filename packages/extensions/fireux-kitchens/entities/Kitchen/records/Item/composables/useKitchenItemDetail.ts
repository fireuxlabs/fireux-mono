// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/composables/useKitchenItemDetail.ts
import type { MaybeRefOrGetter } from 'vue'
import type { KitchenItem } from '../shared/item.model'

export function useKitchenItemDetail(
  kitchenId: MaybeRefOrGetter<string | undefined>,
  itemId: MaybeRefOrGetter<string | undefined>,
) {
  const { uid } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const encodedKitchenId = computed(() => encodeURIComponent(toValue(kitchenId) ?? ''))
  const id = computed(() => {
    const value = toValue(itemId)
    return isItemRouteId(value) ? value : undefined
  })
  const encodedItemId = computed(() => encodeURIComponent(id.value ?? ''))

  const { data, status, error } = useFetch(
    () => `/api/kitchen/${encodedKitchenId.value}/items/${encodedItemId.value}/detail` as const,
    {
      $fetch: $firebaseFetch,
      key: () => `kitchen:item-detail:${uid.value ?? ''}:${encodedKitchenId.value}:${encodedItemId.value}`,
      server: false,
      serialize: false,
      enabled: () => !!uid.value && !!encodedKitchenId.value && !!id.value,
      dedupe: 'defer',
    },
  )

  const current = computed(() => {
    const detail = data.value
    return uid.value && encodedKitchenId.value && status.value === 'success' && detail?.item.id === id.value
      ? detail
      : undefined
  })

  return {
    data: computed(() => current.value?.item),
    editingAvailable: computed(() => current.value?.editingAvailable === true),
    replaceItem(item: KitchenItem) {
      const detail = current.value
      if (detail?.item.id === item.id) data.value = { ...detail, item }
    },
    error,
  }
}

function isItemRouteId(value: unknown): value is string {
  return typeof value === 'string' && Boolean(value) &&
    value === value.trim() && value !== '.' && value !== '..' && !value.includes('/')
}
