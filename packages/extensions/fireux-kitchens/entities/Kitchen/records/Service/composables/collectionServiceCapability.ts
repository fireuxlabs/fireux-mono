// packages/extensions/fireux-kitchens/entities/Kitchen/records/Service/composables/collectionServiceCapability.ts
export function useCollectionService(kitchenId?: string) {
  const app = useNuxtApp()
  const session = useAuth()
  const uid = session?.accountId.value
  const services = `/api/kitchen/${encodeURIComponent(kitchenId ?? '')}/services` as const
  const path = `${services}/collection` as const
  const read = useFetch(path, {
    $fetch: app.$firebaseFetch,
    key: `${uid ?? ''}:${path}`,
    server: false,
    serialize: false,
    enabled: () => Boolean(kitchenId && uid && uid === session?.accountId.value),
    watch: false,
    dedupe: 'defer',
  })
  return { data: read.data, error: read.error }
}
