// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/composables/useKitchenItem.ts
import type { MaybeRefOrGetter } from 'vue'
import type { KitchenItemChanges, KitchenItemFields } from '../shared/item.model'

export function useKitchenItem(kitchenIdSource: MaybeRefOrGetter<string | undefined>) {
  const { user } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const kitchenId = computed(() => toValue(kitchenIdSource))
  const enabled = computed(() => !!user.value && !!kitchenId.value && kitchenId.value !== '.' && kitchenId.value !== '..')
  const path = computed(() => `/api/kitchen/${encodeURIComponent(kitchenId.value ?? '')}/items` as const)

  const itemPath = (id: string) => `${path.value}/${encodeURIComponent(id)}` as const

  async function patch(id: string, changes: KitchenItemChanges, signal: AbortSignal, refresh: () => Promise<unknown>) {
    if (!enabled.value || !id || signal.aborted) return
    const uid = user.value?.uid
    const target = itemPath(id)
    const active = () => !signal.aborted && user.value?.uid === uid && itemPath(id) === target
    try {
      const item = await $firebaseFetch(target, { method: 'PATCH', body: changes, signal })
      if (active() && item.id === id) return item
    } catch (cause) {
      const code = (cause as { statusCode?: number })?.statusCode
      if (active() && (code === 401 || code === 403 || code === 404)) await refresh()
      throw cause
    }
  }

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

    async function setAvailability(id: string, available: boolean, signal: AbortSignal) {
      if (status.value !== 'success' || !data.value?.some(item => item.id === id)) return
      const saved = await patch(id, { available }, signal, refresh)
      if (!signal.aborted && saved && data.value) {
        data.value = data.value.map(item => item.id === id ? saved : item)
      }
    }

    return {
      data: computed(() => enabled.value && status.value === 'success' ? data.value : undefined),
      status, error, refresh, scopeKey, create, setAvailability,
    }
  }

  function detail(itemId: MaybeRefOrGetter<string | undefined>) {
    const id = computed(() => toValue(itemId))
    const target = computed(() => itemPath(id.value ?? ''))
    const scopeKey = computed(() => `kitchen:item-detail:${user.value?.uid ?? ''}:${target.value}`)
    const { data, status, error, refresh } = useFirebaseFetch(target, {
      key: scopeKey,
      enabled: () => enabled.value && !!id.value && id.value !== '.' && id.value !== '..',
    })
    const current = computed(() =>
      enabled.value && status.value === 'success' && data.value?.id === id.value ? data.value : undefined,
    )

    async function update(changes: KitchenItemChanges, signal: AbortSignal) {
      if (!current.value) throw new Error('Kitchen Item editing is unavailable.')
      const saved = await patch(current.value.id, changes, signal, refresh)
      if (!signal.aborted && saved && current.value?.id === saved.id) {
        data.value = { ...current.value, ...saved }
      }
    }

    return { data: current, status, error, refresh, scopeKey, update }
  }

  return { collection, detail }
}
