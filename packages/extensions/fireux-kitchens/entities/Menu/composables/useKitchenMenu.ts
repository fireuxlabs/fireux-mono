// packages/extensions/fireux-kitchens/entities/Menu/composables/useKitchenMenu.ts
import type { MaybeRefOrGetter } from 'vue'
import type { MenuChanges } from '../shared/menu.model'

export function useKitchenMenu(kitchenId: MaybeRefOrGetter<string | undefined>) {
  const { uid } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const kitchen = computed(() => toValue(kitchenId))
  const enabled = computed(() => !!uid.value && !!kitchen.value && kitchen.value !== '.' && kitchen.value !== '..')
  const path = computed(() => `/api/kitchen/${encodeURIComponent(kitchen.value ?? '')}/menus` as const)

  function collection() {
    const scopeKey = computed(() => `kitchen:menu-collection:${uid.value ?? ''}:${path.value}`)
    const { data, status, error, refresh } = useFetch(path, {
      $fetch: $firebaseFetch,
      key: scopeKey,
      server: false,
      serialize: false,
      enabled,
      dedupe: 'defer',
    })

    return {
      data: computed(() => enabled.value && status.value === 'success' ? data.value : undefined),
      status, error, refresh, scopeKey,
    }
  }

  function detail(menuId: MaybeRefOrGetter<string | undefined>) {
    const id = computed(() => toValue(menuId))
    const menuPath = computed(() => `${path.value}/${encodeURIComponent(id.value ?? '')}` as const)
    const scopeKey = computed(() => `kitchen:menu-detail:${uid.value ?? ''}:${menuPath.value}`)
    const { data, status, error, refresh } = useFetch(menuPath, {
      $fetch: $firebaseFetch,
      key: scopeKey,
      server: false,
      serialize: false,
      enabled: () => enabled.value && !!id.value && id.value !== '.' && id.value !== '..',
      dedupe: 'defer',
    })
    const current = computed(() =>
      enabled.value && status.value === 'success' && data.value?.id === id.value ? data.value : undefined,
    )

    const saving = ref(false)

    async function update(changes: MenuChanges, signal: AbortSignal) {
      if (!current.value || saving.value) throw new Error('Kitchen Menu editing is unavailable.')
      const scope = scopeKey.value
      saving.value = true
      try {
        const menu = await $firebaseFetch(menuPath.value, { method: 'PATCH', body: changes, signal })
        if (!signal.aborted && scope === scopeKey.value && current.value) {
          data.value = { ...current.value, ...menu }
        }
      } finally {
        saving.value = false
      }
    }

    return { data: current, status, error, refresh, scopeKey, saving, update }
  }

  return { collection, detail }
}
