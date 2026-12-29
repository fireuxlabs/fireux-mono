// packages/extensions/fireux-kitchens/entities/Menu/composables/useMenu.ts
import type { MaybeRefOrGetter } from 'vue'
import type { Menu } from '../shared/menu.model'

type Selection = MaybeRefOrGetter<string | undefined>

function valid(id?: string) {
  return !!id && id !== '.' && id !== '..'
}

export function useMenu(source: Selection) {
  const { user } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const kitchenId = toRef(source)
  const path = computed(() => `/api/kitchen/${encodeURIComponent(kitchenId.value ?? '')}/menus` as const)
  const menuPath = (id: string) => `${path.value}/${encodeURIComponent(id)}` as const
  const key = computed(() => `kitchen:menu-collection:${user.value?.uid ?? ''}:${path.value}`)
  const menuKey = (id: string) => `kitchen:menu-detail:${user.value?.uid ?? ''}:${menuPath(id)}`

  let scope = new AbortController()
  onScopeDispose(() => scope.abort())
  watch(key, () => {
    scope.abort()
    scope = new AbortController()
  }, { flush: 'sync' })

  function collection() {
    return useFirebaseFetch(path, { key, enabled: () => valid(kitchenId.value) })
  }

  function detail(source: Selection) {
    const id = toRef(source)
    const scopeKey = computed(() => menuKey(id.value ?? ''))
    const result = useFirebaseFetch(() => menuPath(id.value ?? ''), {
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

  async function create(fields: Pick<Menu, 'name' | 'description'>, caller?: AbortSignal) {
    if (!valid(kitchenId.value)) throw new Error('Menu creation is unavailable.')
    const signal = caller ? AbortSignal.any([scope.signal, caller]) : scope.signal
    const menu = await $firebaseFetch(path.value, { method: 'POST', body: fields, signal })
    signal.throwIfAborted()
    void refreshNuxtData(key.value)
    return menu
  }

  async function update(id: string, changes: Partial<Pick<Menu, 'name' | 'description'>>, caller?: AbortSignal) {
    if (!valid(kitchenId.value) || !valid(id)) throw new Error('Menu editing is unavailable.')
    const signal = caller ? AbortSignal.any([scope.signal, caller]) : scope.signal
    const keys = [key.value, menuKey(id)]
    try {
      const saved = await $firebaseFetch(menuPath(id), { method: 'PATCH', body: changes, signal })
      signal.throwIfAborted()
      if (saved.id !== id || ('kitchen_id' in saved && saved.kitchen_id !== kitchenId.value)) throw new Error('Unexpected Menu response.')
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

  async function remove(id: string, caller?: AbortSignal): Promise<void> {
    if (!valid(kitchenId.value) || !valid(id)) throw new Error('Invalid Menu scope.')
    const list = key.value
    const detail = menuKey(id)
    const signal = caller ? AbortSignal.any([scope.signal, caller]) : scope.signal
    await $firebaseFetch(menuPath(id), { method: 'DELETE', signal })
    signal.throwIfAborted()
    clearNuxtData(detail)
    await refreshNuxtData(list)
  }

  return { read, create, update, delete: remove }
}
