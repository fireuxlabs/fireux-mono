import type { NavigationMenuItem } from '@nuxt/ui'

export function getWorkspaceNavigation(path: string): NavigationMenuItem[] {
  const itemsPath = '/workspace/items'
  const itemsActive = path === itemsPath || path.startsWith(`${itemsPath}/`)

  return [
    { label: 'Overview', to: '/workspace', exact: true },
    {
      label: 'Menus',
      to: '/workspace/menus',
      defaultOpen: true,
      children: [{ label: 'Items', to: itemsPath, active: itemsActive }],
    },
    { label: 'Services', to: '/workspace/services' },
  ]
}
