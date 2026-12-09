// packages/extensions/fireux-kitchens/entities/Menu/composables/useMenu.ts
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
  return useFetch(path, {
    $fetch: app.$firebaseFetch,
    key: `${uid ?? ''}:${path}`,
    server: false,
    serialize: false,
    enabled: () => Boolean(hasKitchen && uid && uid === session?.accountId.value),
    watch: false,
    dedupe: 'defer',
  })
}

function useManagedMenu(collectionPath: MenuPath, hasKitchen: boolean, menuId?: string) {
  const app = useNuxtApp()
  const session = useAuth()
  const uid = session?.accountId.value
  const path: ManagedMenuPath = `${collectionPath}/${encodeURIComponent(menuId ?? '')}`
  return useFetch(path, {
    $fetch: app.$firebaseFetch,
    key: `${uid ?? ''}:${path}`,
    server: false,
    serialize: false,
    enabled: () => Boolean(hasKitchen && menuId && uid && uid === session?.accountId.value),
    watch: false,
    dedupe: 'defer',
  })
}

function usePublicMenu(kitchenId: string, menuId: string) {
  return useFetch(`/api/public-menu/${encodeURIComponent(kitchenId)}/${encodeURIComponent(menuId)}`, {
    cache: 'no-store',
    retry: 0,
  })
}
