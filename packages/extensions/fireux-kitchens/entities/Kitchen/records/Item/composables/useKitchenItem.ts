// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/composables/useKitchenItem.ts
import type { MaybeRefOrGetter } from 'vue'
import type { KitchenItemChanges, KitchenItemFields } from '../shared/item.model'

export function useKitchenItem(kitchenIdSource: MaybeRefOrGetter<string | undefined>) {
  const { user } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const kitchenId = computed(() => toValue(kitchenIdSource))
  const enabled = computed(() => !!user.value && !!kitchenId.value && kitchenId.value !== '.' && kitchenId.value !== '..')
  const path = computed(() => `/api/kitchen/${encodeURIComponent(kitchenId.value ?? '')}/items` as const)

  function collection() {
    const scopeKey = computed(() => `kitchen:item-collection:${user.value?.uid ?? ''}:${path.value}`)
    const { data, status, error, refresh } = useFirebaseFetch(path, {
      key: scopeKey,
      enabled,
    })

    async function create(fields: KitchenItemFields, signal: AbortSignal, menuId?: string) {
      if (!enabled.value) throw new Error('Kitchen Item creation is unavailable.')
      const scope = scopeKey.value
      const item = await $firebaseFetch(path.value, { method: 'POST', body: { ...fields, menuId }, signal })
      if (!signal.aborted && scope === scopeKey.value) return item
    }

    return {
      data: computed(() => enabled.value && status.value === 'success' ? data.value : undefined),
      status, error, refresh, scopeKey, create,
    }
  }

  function detail(itemId: MaybeRefOrGetter<string | undefined>) {
    const id = computed(() => toValue(itemId))
    const itemPath = computed(() => `${path.value}/${encodeURIComponent(id.value ?? '')}` as const)
    const scopeKey = computed(() => `kitchen:item-detail:${user.value?.uid ?? ''}:${itemPath.value}`)
    const { data, status, error, refresh } = useFirebaseFetch(itemPath, {
      key: scopeKey,
      enabled: () => enabled.value && !!id.value && id.value !== '.' && id.value !== '..',
    })
    const current = computed(() =>
      enabled.value && status.value === 'success' && data.value?.id === id.value ? data.value : undefined,
    )

    async function update(changes: KitchenItemChanges, signal: AbortSignal) {
      if (!current.value) throw new Error('Kitchen Item editing is unavailable.')
      const scope = scopeKey.value
      try {
        const item = await $firebaseFetch(itemPath.value, { method: 'PATCH', body: changes, signal })
        if (signal.aborted || scope !== scopeKey.value || !current.value) return
        data.value = { ...current.value, ...item }
      } catch (cause) {
        const code = (cause as { statusCode?: number })?.statusCode
        if (code === 404 && !signal.aborted && scope === scopeKey.value) await refresh()
        throw cause
      }
    }

    return { data: current, status, error, refresh, scopeKey, update }
  }

  return { collection, detail }
}
