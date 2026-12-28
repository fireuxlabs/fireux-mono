// packages/extensions/fireux-kitchens/entities/Menu/composables/useMenu.ts
import type { MaybeRefOrGetter } from 'vue'
import type { Menu } from '../shared/menu.model'
import type { MenuImport } from '../shared/import'
import type { MenuCommand } from '../shared/menu.command'

type Selection = MaybeRefOrGetter<string | undefined>

function valid(id?: string) {
  return !!id && id !== '.' && id !== '..'
}

export function useMenu(source: Selection) {
  const { user } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const kitchenId = toRef(source)
  const kitchenPath = computed(() => `/api/kitchen/${encodeURIComponent(kitchenId.value ?? '')}` as const)
  const path = computed(() => `${kitchenPath.value}/menus` as const)
  const menuPath = (id: string) => `${path.value}/${encodeURIComponent(id)}` as const
  const key = computed(() => `kitchen:menu-collection:${user.value?.uid ?? ''}:${path.value}`)
  const menuKey = (id: string) => `kitchen:menu-detail:${user.value?.uid ?? ''}:${menuPath(id)}`
  const creating = ref(false)
  const saving = ref(false)
  let scope = new AbortController()
  onScopeDispose(() => scope.abort())
  watch(key, () => {
    scope.abort()
    scope = new AbortController()
    creating.value = saving.value = false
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

  async function post<T extends 'menus' | 'menu-import'>(endpoint: T, body: Pick<Menu, 'name' | 'description'> | MenuImport) {
    if (creating.value || !valid(kitchenId.value)) throw new Error('Menu creation is unavailable.')
    const { signal } = scope
    creating.value = true
    try {
      const saved = await $firebaseFetch(`${kitchenPath.value}/${endpoint}` as const, { method: 'POST', body, signal })
      signal.throwIfAborted()
      void refreshNuxtData(key.value)
      return saved
    } finally {
      if (!signal.aborted) creating.value = false
    }
  }

  async function update(id: string, command: MenuCommand, caller?: AbortSignal) {
    if (saving.value || !valid(kitchenId.value) || !valid(id)) throw new Error('Menu editing is unavailable.')
    const owner = scope.signal
    const signal = caller ? AbortSignal.any([owner, caller]) : owner
    const detailKey = menuKey(id)
    saving.value = true
    try {
      const saved = await $firebaseFetch(menuPath(id), { method: 'PATCH', body: command, signal })
      signal.throwIfAborted()
      if (saved.id !== id) throw new Error('Unexpected Menu response.')
      const cache = effectScope()
      cache.run(() => {
        const { data } = useNuxtData<typeof saved>(detailKey)
        if (data.value?.id === id) data.value = saved
      })
      cache.stop()
      void refreshNuxtData(key.value)
      return saved
    } catch (cause) {
      const code = (cause as { statusCode?: number }).statusCode
      if (!signal.aborted && (code === 401 || (code === 403 && command.action !== 'publish') || code === 404)) {
        clearNuxtData(detailKey)
        void refreshNuxtData([key.value, detailKey])
      }
      throw cause
    } finally {
      if (!owner.aborted) saving.value = false
    }
  }

  async function remove(id: string, signal?: AbortSignal): Promise<void> {
    if (!valid(kitchenId.value) || !valid(id)) throw new Error('Invalid Menu scope.')
    const list = key.value
    const detail = menuKey(id)
    const owner = scope.signal
    await $firebaseFetch(menuPath(id), { method: 'DELETE', signal: signal ? AbortSignal.any([owner, signal]) : owner })
    owner.throwIfAborted()
    clearNuxtData(detail)
    await refreshNuxtData(list)
  }

  return {
    read, update, delete: remove, creating, saving,
    create: (fields: Pick<Menu, 'name' | 'description'>) => post('menus', fields),
    importMenu: (fields: MenuImport) => post('menu-import', fields),
  }
}
