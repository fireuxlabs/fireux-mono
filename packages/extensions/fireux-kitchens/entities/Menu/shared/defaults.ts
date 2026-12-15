// packages/extensions/fireux-kitchens/entities/Menu/shared/defaults.ts
export const defaultMenus = [
  { id: 'food', name: 'Food' },
  { id: 'drinks', name: 'Drinks' },
  { id: 'merchandise', name: 'Merchandise' },
]

export function isDefaultMenu(id: string) {
  return defaultMenus.some(menu => menu.id === id)
}

export function menuOrder(id: string) {
  const index = defaultMenus.findIndex(menu => menu.id === id)
  return index === -1 ? defaultMenus.length : index
}
