// packages/extensions/fireux-kitchens/entities/Menu/composables/useKitchenMenu.ts
import type { MaybeRefOrGetter } from 'vue'
import type { Menu } from '../shared/menu.model'
import type { MenuImport } from '../shared/import'
import type { MenuCommand } from '../shared/menu.command'

export function useKitchenMenu(kitchenIdSource: MaybeRefOrGetter<string | undefined>) {
  const { user } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const kitchenId = computed(() => toValue(kitchenIdSource))
  const enabled = computed(() => !!user.value && !!kitchenId.value && kitchenId.value !== '.' && kitchenId.value !== '..')
  const path = computed(() => `/api/kitchen/${encodeURIComponent(kitchenId.value ?? '')}/menus` as const)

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

    async function post(fields?: Pick<Menu, 'name' | 'description'> | MenuImport, refreshItems?: () => Promise<unknown>) {
      if (request.value || !enabled.value || status.value !== 'success' || !data.value) return
      const controller = new AbortController()
      request.value = controller
      try {
        const options = { method: 'POST', body: fields, signal: controller.signal } as const
        const result = fields && 'source' in fields
          ? await $firebaseFetch(`/api/kitchen/${encodeURIComponent(kitchenId.value!)}/menu-import` as const, options)
          : await $firebaseFetch(path.value, options)
        if (!controller.signal.aborted && refreshItems) await refreshItems()
        if (!controller.signal.aborted) return result
      } catch (cause) {
        if (!controller.signal.aborted) throw cause
      } finally {
        if (request.value === controller) request.value = undefined
      }
    }

    async function create(fields: Pick<Menu, 'name' | 'description'> | MenuImport, refreshItems?: () => Promise<unknown>) {
      const result = await post(fields, refreshItems)
      if (result && 'id' in result) return result
    }

    async function createDefaults() {
      if (await post()) await refresh()
    }

    return {
      data: computed(() => enabled.value && status.value === 'success' ? data.value : undefined),
      status, error, refresh, scopeKey, create, createDefaults,
      creating: computed(() => !!request.value),
    }
  }

  function detail(menuId: MaybeRefOrGetter<string | undefined>) {
    const id = computed(() => toValue(menuId))
    const menuPath = computed(() => `${path.value}/${encodeURIComponent(id.value ?? '')}` as const)
    const scopeKey = computed(() => `kitchen:menu-detail:${user.value?.uid ?? ''}:${menuPath.value}`)
    const { data, status, error, refresh } = useFirebaseFetch(menuPath, {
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
          data.value = { ...current.value, ...menu }
        }
      } catch (cause) {
        const code = (cause as { statusCode?: number })?.statusCode
        if (code === 404 && !signal.aborted && scope === scopeKey.value) await refresh()
        throw cause
      } finally {
        saving.value = false
      }
    }

    return { data: current, status, error, refresh, scopeKey, saving, update }
  }

  return { collection, detail }
}
