// packages/extensions/fireux-kitchens/entities/Menu/composables/useKitchenMenuCollection.ts
import type { MaybeRefOrGetter } from 'vue'

export function useKitchenMenuCollection(kitchenId: MaybeRefOrGetter<string | undefined>) {
  const { uid } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const encodedId = computed(() => encodeURIComponent(toValue(kitchenId) ?? ''))

  const scopeKey = computed(() => `kitchen:menu-collection:${uid.value ?? ''}:${encodedId.value}`)

  const { data, status, error } = useFetch(() => `/api/kitchen/${encodedId.value}/menus` as const, {
    $fetch: $firebaseFetch,
    key: scopeKey,
    server: false,
    serialize: false,
    enabled: () => !!uid.value && !!encodedId.value,
    dedupe: 'defer',
  })

  return {
    data: computed(() => uid.value && encodedId.value && status.value === 'success' ? data.value : undefined),
    error,
    scopeKey,
    async create(fields: { name: string; description: string }, signal?: AbortSignal) {
      if (!uid.value || !encodedId.value) throw new Error('Kitchen Menu creation is unavailable.')
      const scope = scopeKey.value
      const menu = await $firebaseFetch(`/api/kitchen/${encodedId.value}/menus` as const, {
        method: 'POST', body: fields, signal,
      })
      if (!signal?.aborted && scope === scopeKey.value) return menu
    },
  }
}
