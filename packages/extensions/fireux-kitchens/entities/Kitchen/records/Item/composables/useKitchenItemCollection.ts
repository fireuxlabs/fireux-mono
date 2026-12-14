// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/composables/useKitchenItemCollection.ts
import type { MaybeRefOrGetter } from 'vue'
import type { KitchenItemFields } from '../shared/item.model'

export function useKitchenItemCollection(kitchenId: MaybeRefOrGetter<string | undefined>) {
  const { uid } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const encodedId = computed(() => encodeURIComponent(toValue(kitchenId) ?? ''))

  const enabled = computed(() => !!uid.value && !!encodedId.value)
  const path = computed(() => `/api/kitchen/${encodedId.value}/items` as const)
  const scopeKey = computed(() => `kitchen:item-collection:${uid.value ?? ''}:${encodedId.value}`)

  const { data, status, error } = useFetch(path, {
    $fetch: $firebaseFetch,
    key: scopeKey,
    server: false,
    serialize: false,
    enabled,
    dedupe: 'defer',
  })

  return {
    data: computed(() => enabled.value && status.value === 'success' ? data.value : undefined),
    error,
    scopeKey,
    async create(fields: KitchenItemFields, signal: AbortSignal) {
      if (!enabled.value) throw new Error('Kitchen Item creation is unavailable.')
      const scope = scopeKey.value
      const item = await $firebaseFetch(`${path.value}/create` as const, {
        method: 'POST', body: fields, signal,
      })
      if (!signal.aborted && scope === scopeKey.value) return item
    },
  }
}
