// packages/extensions/fireux-kitchens/entities/Menu/composables/useKitchenMenu.ts
import type { MaybeRefOrGetter } from 'vue'
import type { MenuCommand } from '../shared/menu.model'

export function useKitchenMenu(kitchenIdSource: MaybeRefOrGetter<string | undefined>) {
  const { uid } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const kitchenId = computed(() => toValue(kitchenIdSource))
  const enabled = computed(() => !!uid.value && !!kitchenId.value && kitchenId.value !== '.' && kitchenId.value !== '..')
  const path = computed(() => `/api/kitchen/${encodeURIComponent(kitchenId.value ?? '')}/menus` as const)

  const saving = ref(false)

  async function patch(id: string, command: MenuCommand, signal: AbortSignal) {
    if (saving.value || !enabled.value || signal.aborted) throw new Error('Menu editing is unavailable.')
    saving.value = true
    try {
      return await $firebaseFetch(`${path.value}/${encodeURIComponent(id)}` as const, { method: 'PATCH', body: command, signal })
    } finally {
      saving.value = false
    }
  }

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

    async function publish(id: string, action: 'publish' | 'withdraw', signal: AbortSignal) {
      const scope = scopeKey.value
      if (!data.value?.some(menu => menu.id === id)) throw new Error('Menu unavailable.')
      const result = await patch(id, { action }, signal)
      if (signal.aborted || scope !== scopeKey.value || !data.value) return
      if ('public_menu_enabled' in result) {
        data.value = data.value.map(menu => menu.id === id ? { ...menu, published: result.public_menu_enabled } : menu)
      }
    }

    return {
      data: computed(() => enabled.value && status.value === 'success' ? data.value : undefined),
      status, error, refresh, scopeKey, saving, publish,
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

    async function update(command: MenuCommand, signal: AbortSignal) {
      if (!current.value) throw new Error('Kitchen Menu editing is unavailable.')
      const scope = scopeKey.value
      const menu = await patch(current.value.id, command, signal)
      if (!signal.aborted && scope === scopeKey.value && current.value) {
        data.value = { ...current.value, ...menu }
      }
    }

    return { data: current, status, error, refresh, scopeKey, saving, update }
  }

  return { collection, detail }
}
