// projects/misebox/misebox-app/app/utils/workspace-navigation.ts
import type { NavigationMenuItem } from '@nuxt/ui'

export function getWorkspaceNavigation(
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
