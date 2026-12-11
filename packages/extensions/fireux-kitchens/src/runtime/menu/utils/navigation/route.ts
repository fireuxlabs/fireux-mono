export type MenuRouteScope =
  | { kind: 'root' }
  | { kind: 'tenant' }
  | { kind: 'directory'; kitchenSlug: string }

export type MenuRouteTarget = {
  menuId: string
}

const text = (value: unknown) => String(value ?? '').trim()
const segment = (value: unknown) => encodeURIComponent(text(value))

export const rootMenuRouteScope = (): MenuRouteScope => ({ kind: 'root' })

export const tenantMenuRouteScope = (): MenuRouteScope => ({ kind: 'tenant' })

export const directoryMenuRouteScope = (
  kitchenSlug: unknown
): MenuRouteScope => ({
  kind: 'directory',
  kitchenSlug: text(kitchenSlug),
})

export function menuDocumentFilePath(options: {
  menuId: unknown
  kitchenSlug?: unknown
}) {
  const menuId = segment(options.menuId)
  if (!menuId) return ''
  const query = new URLSearchParams()
  if (text(options.kitchenSlug))
    query.set('kitchenSlug', text(options.kitchenSlug))
  const suffix = query.toString()
  return `/api/menus/${menuId}/file${suffix ? `?${suffix}` : ''}`
}

export function menuRouteIndexPath(scope: MenuRouteScope) {
  if (scope.kind === 'root' || scope.kind === 'tenant') return '/menus'

  const kitchenSlug = segment(scope.kitchenSlug)
  return kitchenSlug ? `/kitchens/${kitchenSlug}/menu` : ''
}

export function menuRoutePath(options: {
  scope: MenuRouteScope
  menuId: unknown
}) {
  const menuId = segment(options.menuId)
  if (!menuId) return ''
  if (options.scope.kind === 'tenant') return `/${menuId}`

  // Individual Menu destinations are independent of the venue's Menu entrance.
  const indexPath =
    options.scope.kind === 'directory'
      ? text(options.scope.kitchenSlug)
        ? `/kitchens/${segment(options.scope.kitchenSlug)}/menus`
        : ''
      : menuRouteIndexPath(options.scope)

  return indexPath ? `${indexPath}/${menuId}` : ''
}

export function menuCanonicalPath(options: {
  scope: MenuRouteScope
  menuId: unknown
  sourceKitchenSlug?: unknown
  sourceMenuSlug?: unknown
}) {
  const sourceKitchenSlug = text(options.sourceKitchenSlug)
  const sourceMenuSlug = text(options.sourceMenuSlug)

  if (options.scope.kind !== 'tenant' && sourceKitchenSlug && sourceMenuSlug) {
    return menuRoutePath({
      scope: directoryMenuRouteScope(sourceKitchenSlug),
      menuId: sourceMenuSlug,
    })
  }

  return menuRoutePath({
    scope: options.scope,
    menuId: options.menuId,
  })
}

export function menuRouteQrPath(options: {
  scope: MenuRouteScope
  menuId: unknown
}) {
  const menuPath = menuRoutePath(options)
  return menuPath ? `${menuPath}/qr` : ''
}

export function parseMenuRouteTarget(value: unknown): MenuRouteTarget {
  return { menuId: text(value) }
}
