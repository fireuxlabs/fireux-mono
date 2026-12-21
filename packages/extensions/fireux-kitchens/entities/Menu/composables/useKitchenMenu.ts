// packages/extensions/fireux-kitchens/entities/Menu/composables/useKitchenMenu.ts
import type { MaybeRefOrGetter } from 'vue'
import type { MenuCommand } from '../shared/menu.command'

export function useKitchenMenu(kitchenIdSource: MaybeRefOrGetter<string | undefined>) {
  const { user } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const kitchenId = computed(() => toValue(kitchenIdSource))
  const enabled = computed(() => !!user.value && !!kitchenId.value && kitchenId.value !== '.' && kitchenId.value !== '..')
  const path = computed(() => `/api/kitchen/${encodeURIComponent(kitchenId.value ?? '')}/menus` as const)

  async function createDefaults() {
    if (!enabled.value) return
    const owner = user.value?.uid
    const target = path.value
    const result = await $firebaseFetch(target, { method: 'POST' })
    if (user.value?.uid === owner && path.value === target) return result
  }

  function collection() {
    const scopeKey = computed(() => `kitchen:menu-collection:${user.value?.uid ?? ''}:${path.value}`)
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
      status, error, refresh,
    }
  }

  function detail(menuId: MaybeRefOrGetter<string | undefined>) {
    const id = computed(() => toValue(menuId))
    const menuPath = computed(() => `${path.value}/${encodeURIComponent(id.value ?? '')}` as const)
    const scopeKey = computed(() => `kitchen:menu-detail:${user.value?.uid ?? ''}:${menuPath.value}`)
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
    async function update(command: MenuCommand, signal: AbortSignal) {
      if (!current.value || saving.value || signal.aborted) throw new Error('Menu editing is unavailable.')
      const scope = scopeKey.value
      saving.value = true
      try {
        const menu = await $firebaseFetch(menuPath.value, { method: 'PATCH', body: command, signal })
        if (!signal.aborted && scope === scopeKey.value && current.value) {
          data.value = { ...current.value, ...menu }
        }
      } finally {
        saving.value = false
      }
    }

    return { data: current, status, error, refresh, scopeKey, saving, update }
  }

  return { collection, detail, createDefaults }
}
