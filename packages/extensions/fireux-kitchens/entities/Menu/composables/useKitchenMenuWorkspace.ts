// packages/extensions/fireux-kitchens/entities/Menu/composables/useKitchenMenuWorkspace.ts
import type { MaybeRefOrGetter } from 'vue'

export function useKitchenMenuWorkspace() {
  const { auth: { uid }, kitchenId } = useKitchenWorkspace()
  const { $firebaseFetch } = useNuxtApp()
  const encodedId = computed(() => encodeURIComponent(kitchenId.value ?? ''))

  return {
    collection() {
      const { data, status, error } = useFetch(() => `/api/kitchen/${encodedId.value}/menus` as const, {
        $fetch: $firebaseFetch,
        key: () => `kitchen:menu-collection:${uid.value ?? ''}:${encodedId.value}`,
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
    detail(menuId: MaybeRefOrGetter<string | undefined>) {
      const id = computed(() => toValue(menuId))
      const encodedMenuId = computed(() => encodeURIComponent(id.value ?? ''))
      const { data, status, error } = useFetch(() => `/api/kitchen/${encodedId.value}/menus/${encodedMenuId.value}` as const, {
        $fetch: $firebaseFetch,
        key: () => `kitchen:menu-detail:${uid.value ?? ''}:${encodedId.value}:${encodedMenuId.value}`,
        server: false,
        serialize: false,
        enabled: () => !!uid.value && !!encodedId.value && !!encodedMenuId.value,
        dedupe: 'defer',
      })

      return {
        data: computed(() => uid.value && encodedId.value && status.value === 'success' && data.value?.id === id.value
          ? data.value
          : undefined),
        error,
      }
    },
  }
}
