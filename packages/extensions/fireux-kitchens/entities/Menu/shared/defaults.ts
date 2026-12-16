// packages/extensions/fireux-kitchens/entities/Menu/shared/defaults.ts
export const defaultMenus = [
  { id: 'food', name: 'Food', category: 'food' },
  { id: 'drinks', name: 'Drinks', category: 'drink' },
  { id: 'merchandise', name: 'Merchandise', category: 'merchandise' },
] as const

export function isDefaultMenu(id: string): id is (typeof defaultMenus)[number]['id'] {
  return defaultMenus.some(menu => menu.id === id)
}

export function menuOrder(id: string) {
  const index = defaultMenus.findIndex(menu => menu.id === id)
  return index === -1 ? defaultMenus.length : index
}
