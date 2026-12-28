// packages/extensions/fireux-kitchens/entities/Item/composables/useItem.ts
import type { MaybeRefOrGetter } from 'vue'
import type { KitchenItemChanges, KitchenItemFields } from '../shared/item.model'

type Selection = MaybeRefOrGetter<string | undefined>

function valid(id?: string) {
  return !!id && id !== '.' && id !== '..'
}

export function useItem(source: Selection) {
  const { user } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const kitchenId = toRef(source)
  const path = computed(() => `/api/kitchen/${encodeURIComponent(kitchenId.value ?? '')}/items` as const)
  const itemPath = (id: string) => `${path.value}/${encodeURIComponent(id)}` as const
  const key = computed(() => `kitchen:item-collection:${user.value?.uid ?? ''}:${path.value}`)
  const itemKey = (id: string) => `kitchen:item-detail:${user.value?.uid ?? ''}:${itemPath(id)}`
  let scope = new AbortController()
  onScopeDispose(() => scope.abort())
  watch(key, () => {
    scope.abort()
    scope = new AbortController()
  }, { flush: 'sync' })

  function collection() {
    const result = useFirebaseFetch(path, { key, enabled: () => valid(kitchenId.value) })
    return { ...result, scopeKey: key }
  }

  function detail(source: Selection) {
    const id = toRef(source)
    const scopeKey = computed(() => itemKey(id.value ?? ''))
    const result = useFirebaseFetch(() => itemPath(id.value ?? ''), {
      key: scopeKey,
      enabled: () => valid(kitchenId.value) && valid(id.value),
    })
    return { ...result, scopeKey }
  }

  function read(): ReturnType<typeof collection>
  function read(id: Selection): ReturnType<typeof detail>
  function read(...args: [] | [Selection]) {
    return args.length ? detail(args[0]) : collection()
  }

  async function create(fields: KitchenItemFields, caller?: AbortSignal, menuId?: string) {
    if (!valid(kitchenId.value)) throw new Error('Item creation is unavailable.')
    const signal = caller ? AbortSignal.any([scope.signal, caller]) : scope.signal
    const item = await $firebaseFetch(path.value, { method: 'POST', body: { ...fields, menuId }, signal })
    signal.throwIfAborted()
    void refreshNuxtData(key.value)
    return item
  }

  async function update(id: string, changes: KitchenItemChanges, caller?: AbortSignal) {
    if (!valid(kitchenId.value) || !valid(id)) throw new Error('Item editing is unavailable.')
    const signal = caller ? AbortSignal.any([scope.signal, caller]) : scope.signal
    const keys = [key.value, itemKey(id)]
    try {
      const saved = await $firebaseFetch(itemPath(id), { method: 'PATCH', body: changes, signal })
      signal.throwIfAborted()
      if (saved.id !== id) throw new Error('Unexpected Item response.')
      void refreshNuxtData(keys)
      return saved
    } catch (cause) {
      const code = (cause as { statusCode?: number }).statusCode
      if (!signal.aborted && (code === 401 || code === 403 || code === 404)) {
        clearNuxtData(keys)
        void refreshNuxtData(keys)
      }
      throw cause
    }
  }

  async function remove(id: string, signal?: AbortSignal): Promise<void> {
    if (!valid(kitchenId.value) || !valid(id)) throw new Error('Invalid Item scope.')
    const list = key.value
    const detail = itemKey(id)
    const owner = scope.signal
    await $firebaseFetch(itemPath(id), { method: 'DELETE', signal: signal ? AbortSignal.any([owner, signal]) : owner })
    owner.throwIfAborted()
    clearNuxtData(detail)
    await refreshNuxtData(list)
  }

  return { read, create, update, delete: remove }
}
