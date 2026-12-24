// packages/extensions/fireux-kitchens/entities/Menu/shared/link.ts
export function menuLink(id: string) {
  return '/workspace/menus/' + encodeURIComponent(id)
}

export function studioLink(id: string, kitchenId: string) {
  return '/menus/' + encodeURIComponent(id) + '?kitchen=' + encodeURIComponent(kitchenId)
}
