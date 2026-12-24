// packages/extensions/fireux-kitchens/entities/Menu/composables/useKitchenMenu.ts
import type { MaybeRefOrGetter } from 'vue'
import type { Menu } from '../shared/menu.model'
import type { MenuImport } from '../shared/import'
import type { MenuCommand } from '../shared/menu.command'

export function useKitchenMenu(kitchenIdSource: MaybeRefOrGetter<string | undefined>) {
  const { user } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const kitchenId = toRef(kitchenIdSource)
  const enabled = computed(() => !!user.value && !!kitchenId.value && kitchenId.value !== '.' && kitchenId.value !== '..')
  const kitchenPath = computed(() => `/api/kitchen/${encodeURIComponent(kitchenId.value ?? '')}` as const)
  const path = computed(() => `${kitchenPath.value}/menus` as const)

  function collection() {
    const scopeKey = computed(() => `kitchen:menu-collection:${user.value?.uid ?? ''}:${path.value}`)
    const { data, status, error, refresh } = useFirebaseFetch(path, {
      key: scopeKey,
      enabled,
    })

    const request = shallowRef<AbortController>()
    function cancel() {
      request.value?.abort()
      request.value = undefined
    }
    watch(scopeKey, cancel, { flush: 'sync' })
    onScopeDispose(cancel)

    async function post(endpoint: 'menus' | 'menu-import', body: Pick<Menu, 'name' | 'description'> | MenuImport) {
      if (request.value || !enabled.value || status.value !== 'success' || !data.value) return
      const controller = new AbortController()
      request.value = controller
      try {
        const result = await $firebaseFetch(`${kitchenPath.value}/${endpoint}` as const, {
          method: 'POST', body, signal: controller.signal,
        })
        if (controller.signal.aborted) return
        return result
      } catch (cause) {
        if (!controller.signal.aborted) throw cause
      } finally {
        if (request.value === controller) request.value = undefined
      }
    }

    return {
      data: computed(() => enabled.value && status.value === 'success' ? data.value : undefined),
      status, error, refresh, scopeKey,
      create: (fields: Pick<Menu, 'name' | 'description'>) => post('menus', fields),
      importMenu: (fields: MenuImport) => post('menu-import', fields),
      creating: computed(() => !!request.value),
    }
  }

  function detail(menuId: MaybeRefOrGetter<string | undefined>) {
    const id = toRef(menuId)
    const menuPath = computed(() => `${path.value}/${encodeURIComponent(id.value ?? '')}` as const)
    const scopeKey = computed(() => `kitchen:menu-detail:${user.value?.uid ?? ''}:${menuPath.value}`)
    const { data, status, error, refresh, clear } = useFirebaseFetch(menuPath, {
      key: scopeKey,
      enabled: () => enabled.value && !!id.value && id.value !== '.' && id.value !== '..',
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
          if (menu.id !== current.value.id) throw new Error('Unexpected Menu response.')
          data.value = { ...current.value, ...menu }
        }
      } catch (cause) {
        const code = (cause as { statusCode?: number })?.statusCode
        if (!signal.aborted && scope === scopeKey.value) {
          if (code === 401 || (code === 403 && command.action !== 'publish')) {
            clear()
            error.value = createError({ statusCode: code })
            status.value = 'error'
          } else if (code === 404) await refresh()
        }
        throw cause
      } finally {
        saving.value = false
      }
    }

    return { data: current, status, error, refresh, scopeKey, saving, update }
  }

  return { collection, detail }
}
