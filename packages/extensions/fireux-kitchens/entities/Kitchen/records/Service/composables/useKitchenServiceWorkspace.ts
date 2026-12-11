// packages/extensions/fireux-kitchens/entities/Kitchen/records/Service/composables/useKitchenServiceWorkspace.ts
export function useKitchenServiceWorkspace() {
  const { auth: { uid }, kitchenId } = useKitchenWorkspace()
  const { $firebaseFetch } = useNuxtApp()
  const encodedId = computed(() => encodeURIComponent(kitchenId.value ?? ''))

  return {
    collection() {
      const { data, status, error } = useFetch(() => `/api/kitchen/${encodedId.value}/services` as const, {
        $fetch: $firebaseFetch,
        key: () => `kitchen:service-collection:${uid.value ?? ''}:${encodedId.value}`,
        server: false,
        serialize: false,
        enabled: () => !!uid.value && !!encodedId.value,
        dedupe: 'defer',
      })

      return {
        data: computed(() => uid.value && encodedId.value && status.value === 'success' ? data.value : undefined),
        error,
      }
    },
  }
}
