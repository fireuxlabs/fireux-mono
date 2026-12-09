// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/composables/useKitchenItemCollection.ts
import type { MaybeRefOrGetter } from 'vue'

export function useKitchenItemCollection(kitchenId: MaybeRefOrGetter<string | undefined>) {
  const { uid } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const encodedId = computed(() => encodeURIComponent(toValue(kitchenId) ?? ''))

  const { data, status, error } = useFetch(() => `/api/kitchen/${encodedId.value}/items` as const, {
    $fetch: $firebaseFetch,
    key: () => `kitchen:item-collection:${uid.value ?? ''}:${encodedId.value}`,
    server: false,
    serialize: false,
    enabled: () => !!uid.value && !!encodedId.value,
    dedupe: 'defer',
  })

  return {
    data: computed(() => uid.value && encodedId.value && status.value === 'success' ? data.value : undefined),
    error,
  }
}
