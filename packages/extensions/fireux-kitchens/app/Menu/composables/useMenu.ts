// packages/extensions/fireux-kitchens/app/Menu/composables/useMenu.ts
import { useKitchenCommand } from '../../Kitchen/kitchenCommand'
import type { MenuChange } from '../../../shared/Menu/menu.model'

export function useMenu(selection: { public: true; kitchenId: string; menuId: string }): ReturnType<typeof usePublicMenu>
export function useMenu(selection: { kitchenId?: string; menuId: string | undefined }): ReturnType<typeof useManagedMenu>
export function useMenu(selection: { kitchenId?: string }): ReturnType<typeof useMenuCollection>
export function useMenu(selection: { public?: true; kitchenId?: string; menuId?: string }) {
  if (selection.public && selection.kitchenId && selection.menuId) {
    return usePublicMenu(selection.kitchenId, selection.menuId)
  }

  const path = `/api/kitchen/${encodeURIComponent(selection.kitchenId ?? '')}/menus` as const
  const hasKitchen = Boolean(selection.kitchenId)
  return 'menuId' in selection
    ? useManagedMenu(path, hasKitchen, selection.menuId)
    : useMenuCollection(path, hasKitchen)
}

type MenuPath = `/api/kitchen/${string}/menus`
type ManagedMenuPath = `${MenuPath}/${string}`

function useMenuCollection(path: MenuPath, hasKitchen: boolean) {
  const app = useNuxtApp()
  const session = useAuth()
  const uid = session?.accountId.value
  const read = useFetch(path, {
    $fetch: app.$firebaseFetch,
    key: `${uid ?? ''}:${path}`,
    server: false,
    serialize: false,
    enabled: () => Boolean(hasKitchen && uid && uid === session?.accountId.value),
    watch: false,
    dedupe: 'defer',
  })
  const { run, pending: creating } = useKitchenCommand()

  function create(name: string) {
    if (!hasKitchen) return
    return run(async (fetch, signal) => {
      const draft = await fetch(path, {
        method: 'POST', body: { name }, retry: 0, signal,
      })
      if (signal.aborted) return
      await app.runWithContext(() => read.refresh({ dedupe: 'cancel', signal }))
      if (!signal.aborted) return draft
    })
  }

  return { ...read, create, creating }
}

function useManagedMenu(collectionPath: MenuPath, hasKitchen: boolean, menuId?: string) {
  const app = useNuxtApp()
  const session = useAuth()
  const uid = session?.accountId.value
  const path: ManagedMenuPath = `${collectionPath}/${encodeURIComponent(menuId ?? '')}`
  const read = useFetch(path, {
    $fetch: app.$firebaseFetch,
    key: `${uid ?? ''}:${path}`,
    server: false,
    serialize: false,
    enabled: () => Boolean(hasKitchen && menuId && uid && uid === session?.accountId.value),
    watch: false,
    dedupe: 'defer',
  })
  const { run, pending: saving } = useKitchenCommand()

  function change(changes: MenuChange) {
    if (!hasKitchen || !menuId || !read.data.value) return
    return run(async (fetch, signal) => {
      const menu = await fetch(path, {
        method: 'PATCH', body: changes, retry: 0, signal,
      })
      if (signal.aborted) return
      if (changes.action === 'publish' || changes.action === 'unpublish') {
        app.runWithContext(() => clearNuxtData(`${uid ?? ''}:${collectionPath}`))
      }
      read.clear()
      read.data.value = menu
      read.status.value = 'success'
      return true
    })
  }

  return { ...read, change, saving }
}

function usePublicMenu(kitchenId: string, menuId: string) {
  return useFetch(`/api/public-menu/${encodeURIComponent(kitchenId)}/${encodeURIComponent(menuId)}`, {
    cache: 'no-store',
    retry: 0,
  })
}
