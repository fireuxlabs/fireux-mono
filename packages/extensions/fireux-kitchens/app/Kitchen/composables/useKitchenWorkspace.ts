// packages/extensions/fireux-kitchens/app/Kitchen/composables/useKitchenWorkspace.ts
import type { NavigationMenuItem } from '@nuxt/ui'
import { useWorkspace } from 'fireux-workspace/useWorkspace'
import { useKitchen } from './useKitchen'
import { useMenu } from '../../Menu/composables/useMenu'

export function useKitchenWorkspace(id?: string) {
  const workspace = useWorkspace()
  const route = useRouter().currentRoute
  const kitchen = useKitchen({ id })
  const navigation = computed(() => {
    const entity = kitchen.data.value
    const base = workspace.entityFromRoute.value && entity
      ? `/kitchens/${encodeURIComponent(entity.id)}`
      : '/workspace'
    return getWorkspaceNavigation(route.value.path, base, entity)
  })

  return {
    kitchen,
    entity: kitchen.data,
    pending: kitchen.pending,
    error: kitchen.error,
    navigation,
    useSwitcher() {
      const kitchens = id && !workspace.entityFromRoute.value ? useKitchen() : undefined
      return workspace.switcher(kitchens?.data ?? ref())
    },
    label: 'Kitchen',
    emptyTitle: 'Choose a Kitchen',
    emptyActions: [{ label: 'Your Kitchens', to: '/kitchens' }],
    capabilities: {
      ...kitchen.capabilities,
      menus: {
        collection: () => useMenu({ kitchenId: id }),
        detail: (menuId?: string) => useMenu({ kitchenId: id, menuId }),
      },
    },
  }
}

function getWorkspaceNavigation(
  path: string,
  base: string,
  { servicesAvailable, ordersAvailable }: { servicesAvailable?: boolean; ordersAvailable?: boolean } = {},
): NavigationMenuItem[] {
  const itemsPath = `${base}/items`
  const itemsActive = path === itemsPath || path.startsWith(`${itemsPath}/`)

  return [
    { label: 'Overview', to: base, exact: true },
    {
      label: 'Menus',
      to: `${base}/menus`,
      defaultOpen: true,
      children: [{ label: 'Items', to: itemsPath, active: itemsActive }],
    },
    ...(servicesAvailable ? [{ label: 'Services', to: `${base}/services` }] : []),
    ...(ordersAvailable ? [{ label: 'Orders', to: `${base}/orders` }] : []),
  ]
}
