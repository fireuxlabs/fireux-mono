// packages/extensions/fireux-kitchens/entities/Menu/composables/useKitchenMenuDetail.ts
import type { MaybeRefOrGetter } from 'vue'
import type { MenuChanges } from '../server/menu.model'

export function useKitchenMenuDetail(
  kitchenId: MaybeRefOrGetter<string | undefined>,
  menuId: MaybeRefOrGetter<string | undefined>,
) {
  const { uid } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const encodedKitchenId = computed(() => encodeURIComponent(toValue(kitchenId) ?? ''))
  const id = computed(() => toValue(menuId))
  const encodedMenuId = computed(() => encodeURIComponent(id.value ?? ''))

  const scopeKey = computed(() => `kitchen:menu-detail:${uid.value ?? ''}:${encodedKitchenId.value}:${encodedMenuId.value}`)
  const path = computed(() => `/api/kitchen/${encodedKitchenId.value}/menus/${encodedMenuId.value}` as const)

  const { data, status, error } = useFetch(
    () => `${path.value}` as const,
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

  const saving = ref(false)

  return {
    data: current,
    saving,
    scopeKey,
    async update(changes: MenuChanges, signal?: AbortSignal) {
      if (!current.value || saving.value) throw new Error('Kitchen Menu editing is unavailable.')

      const scope = scopeKey.value
      saving.value = true
      try {
        const menu = await $firebaseFetch(path.value, {
          method: 'PATCH', body: changes, signal,
        })
        if (!signal?.aborted && scope === scopeKey.value && current.value) {
          data.value = { ...current.value, ...menu }
        }
      } finally {
        saving.value = false
      }
    },
    error,
  }
}
