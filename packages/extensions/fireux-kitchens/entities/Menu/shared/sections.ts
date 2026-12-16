// packages/extensions/fireux-kitchens/entities/Menu/shared/sections.ts
import type { KitchenItem } from '../../Kitchen/records/Item/shared/item.model'
import type { Menu, MenuItem } from './menu.model'

export function menuGroups({ sections = [], items }: Pick<Menu, 'sections' | 'items'>) {
  const groups = sections.map(section => ({ section, items: [] as MenuItem[] }))
  const byId = new Map(groups.map(group => [group.section.id, group.items]))
  const unassigned: MenuItem[] = []
  for (const item of items) {
    const rows = item.section_id ? byId.get(item.section_id) ?? unassigned : unassigned
    rows.push(item)
  }
  return [...groups, { section: undefined, items: unassigned }]
}

export function customerRows(
  menu: Menu,
  itemFor: (id: string) => Pick<KitchenItem, 'name' | 'description'> | undefined,
  currency?: string,
  sectionId?: string | null,
) {
  const rows = []
  for (const { section, items } of menuGroups(menu)) {
    for (const [index, placement] of items.entries()) {
      const item = itemFor(placement.item_id)
      const { price } = placement
      // Validate the entire Menu even when Studio previews a single section.
      if (!item?.name.trim() || (price !== undefined && !currency)) return null
      if (sectionId !== undefined && (section?.id ?? null) !== sectionId) continue
      rows.push({
        name: item.name,
        description: item.description,
        ...(price !== undefined && { price }),
        ...(section && index === 0 && { heading: section.name }),
      })
    }
  }
  return rows
}
