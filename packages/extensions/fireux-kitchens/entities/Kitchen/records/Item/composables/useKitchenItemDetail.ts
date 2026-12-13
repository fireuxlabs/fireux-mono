// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/composables/useKitchenItemDetail.ts
import type { MaybeRefOrGetter } from 'vue'
import type { KitchenItemChanges } from '../shared/item.model'

export function useKitchenItemDetail(
  kitchenId: MaybeRefOrGetter<string | undefined>,
  itemId: MaybeRefOrGetter<string | undefined>,
) {
  const { uid } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const encodedKitchenId = computed(() => encodeURIComponent(toValue(kitchenId) ?? ''))
  const id = computed(() => toValue(itemId))
  const encodedItemId = computed(() => encodeURIComponent(id.value ?? ''))

  const scopeKey = computed(() => `kitchen:item-detail:${uid.value ?? ''}:${encodedKitchenId.value}:${encodedItemId.value}`)
  const path = computed(() => `/api/kitchen/${encodedKitchenId.value}/items/${encodedItemId.value}` as const)

  const { data, status, error } = useFetch(
    () => `${path.value}/detail` as const,
    {
      $fetch: $firebaseFetch,
      key: scopeKey,
      server: false,
      serialize: false,
      enabled: () => !!uid.value && !!encodedKitchenId.value && !!id.value && id.value !== '.' && id.value !== '..',
      dedupe: 'defer',
    },
  )

  const current = computed(() => {
    const detail = data.value
    return uid.value && encodedKitchenId.value && status.value === 'success' && detail?.id === id.value
      ? detail
      : undefined
  })

  return {
    data: current,
    scopeKey,
    async update(changes: KitchenItemChanges, signal?: AbortSignal) {
      if (!current.value) throw new Error('Kitchen Item editing is unavailable.')

      const scope = scopeKey.value
      const item = await $firebaseFetch(`${path.value}/update` as const, {
        method: 'PATCH', body: changes, signal,
      })
      if (!signal?.aborted && scope === scopeKey.value) data.value = item
    },
    error,
  }
}
