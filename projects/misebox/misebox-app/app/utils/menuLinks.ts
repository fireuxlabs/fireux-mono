// projects/misebox/misebox-app/app/utils/menuLinks.ts
export function workspaceMenuLink(id: string) {
  return '/workspace/menus/' + encodeURIComponent(id)
}

export function studioLink(id: string, kitchenId: string) {
  return '/menus/' + encodeURIComponent(id) + '?kitchen=' + encodeURIComponent(kitchenId)
}

export function publicMenuLink(kitchenId: string, menuId: string) {
  return '/menu/' + encodeURIComponent(kitchenId) + '/' + encodeURIComponent(menuId)
}
