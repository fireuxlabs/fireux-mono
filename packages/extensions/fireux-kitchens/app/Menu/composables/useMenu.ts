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

  const path = selection.kitchenId ? `/api/kitchen/${encodeURIComponent(selection.kitchenId)}/menus` as const : undefined
  return 'menuId' in selection
    ? useManagedMenu(path, selection.menuId)
    : useMenuCollection(path)
}

type MenuPath = `/api/kitchen/${string}/menus`
type ManagedMenuPath = `${MenuPath}/${string}`

function useMenuCollection(path?: MenuPath) {
  const read = useAuthRead(path)
  const { run, pending: creating } = useKitchenCommand()
  const app = useNuxtApp()

  function create(name: string) {
    if (!path) return
    return run(async (token, signal) => {
      const draft = await $fetch(path, {
        method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: { name }, retry: 0, signal,
      })
      if (signal.aborted) return
      await app.runWithContext(() => read.refresh({ dedupe: 'cancel', signal }))
      if (!signal.aborted) return draft
    })
  }

  return { ...read, create, creating }
}

function useManagedMenu(collectionPath?: MenuPath, menuId?: string) {
  const path: ManagedMenuPath | undefined = collectionPath && menuId ? `${collectionPath}/${encodeURIComponent(menuId)}` : undefined
  const read = useAuthRead(path)
  const app = useNuxtApp()
  const { run, pending: saving } = useKitchenCommand()

  function change(changes: MenuChange) {
    if (!path || !read.data.value) return
    return run(async (token, signal) => {
      const draft = await $fetch(path, {
        method: 'PATCH', headers: { Authorization: `Bearer ${token}` }, body: changes, retry: 0, signal,
      })
      if (signal.aborted) return
      if (collectionPath && (changes.action === 'publish' || changes.action === 'unpublish')) {
        app.runWithContext(() => clearAuthRead(collectionPath))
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
