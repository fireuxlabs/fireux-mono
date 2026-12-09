// packages/extensions/fireux-kitchens/entities/Kitchen/records/Order/composables/useOrder.ts
export function useOrder({ kitchenId }: { kitchenId?: string }) {
  const { $firebaseFetch } = useNuxtApp()
  const session = useAuth()
  const uid = session?.accountId.value
  const path = `/api/kitchen/${encodeURIComponent(kitchenId ?? '')}/orders` as const
  return useFetch(path, {
    $fetch: $firebaseFetch,
    key: `${uid ?? ''}:${path}`,
    server: false,
    serialize: false,
    enabled: () => Boolean(kitchenId && uid && uid === session?.accountId.value),
    watch: false,
    dedupe: 'defer',
  })
}
