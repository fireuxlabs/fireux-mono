// packages/extensions/fireux-kitchens/app/Menu/composables/useMenu.ts
import { useKitchenCommand } from '../../Kitchen/kitchenCommand'
import type { MenuDraftChange } from '../../../shared/Menu/menu.model'

export function useMenu(selection: { kitchenId?: string; menuId: string | undefined }): ReturnType<typeof useMenuDraft>
export function useMenu(selection: { kitchenId?: string }): ReturnType<typeof useMenuCollection>
export function useMenu(selection: { kitchenId?: string; menuId?: string }) {
  const path = selection.kitchenId ? `/api/kitchen/${encodeURIComponent(selection.kitchenId)}/menus` as const : undefined
  return 'menuId' in selection
    ? useMenuDraft(path && selection.menuId ? `${path}/${encodeURIComponent(selection.menuId)}` : undefined)
    : useMenuCollection(path)
}

type MenuPath = `/api/kitchen/${string}/menus`
type DraftPath = `${MenuPath}/${string}`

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

function useMenuDraft(path?: DraftPath) {
  const read = useAuthRead(path)
  const { run, pending: saving } = useKitchenCommand()

  function change(changes: MenuDraftChange) {
    if (!path || !read.data.value) return
    return run(async (token, signal) => {
      const draft = await $fetch(path, {
        method: 'PATCH', headers: { Authorization: `Bearer ${token}` }, body: changes, retry: 0, signal,
      })
      if (signal.aborted) return
      read.clear()
      read.data.value = draft
      read.status.value = 'success'
      return true
    })
  }

  return { ...read, change, saving }
}
