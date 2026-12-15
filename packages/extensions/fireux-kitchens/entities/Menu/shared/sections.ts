// packages/extensions/fireux-kitchens/entities/Menu/shared/sections.ts
import type { Menu, MenuPlacement } from './menu.model'

export function menuGroups({ sections = [], items }: Pick<Menu, 'sections' | 'items'>) {
  const groups = sections.map(section => ({ section, items: [] as MenuPlacement[] }))
  const byId = new Map(groups.map(group => [group.section.id, group.items]))
  const unassigned: MenuPlacement[] = []
  for (const item of items) {
    const rows = item.section_id ? byId.get(item.section_id) ?? unassigned : unassigned
    rows.push(item)
  }
  return [...groups, { section: undefined, items: unassigned }]
}

// Only the first dish carries a heading. Empty sections and internal IDs stay private.
export function customerRows(menu: Menu, items: { name: string; description: string; price?: number }[]) {
  const rows = new Map(menu.items.map((row, index) => [row, items[index]!]))
  return menuGroups(menu).flatMap(({ section, items }) =>
    items.map((row, index) => ({
      ...rows.get(row)!,
      ...(section && index === 0 && { heading: section.name }),
    })),
  )
}
