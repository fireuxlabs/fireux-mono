// packages/extensions/fireux-kitchens/entities/Menu/shared/sections.ts
import type { KitchenItem } from '../../Kitchen/records/Item/shared/item.model'
import type { Menu, MenuItem } from './menu.model'

export function menuGroups({ sections = [], items }: Pick<Menu, 'sections' | 'items'>) {
  const active = new Map(items.map(row => [row.id, row]))
  const assigned = new Set<string>()
  const groups = sections.map(section => {
    const rows: MenuItem[] = []
    for (const id of section.menuItemIds) {
      const row = active.get(id)
      if (row) {
        assigned.add(id)
        rows.push(row)
      }
    }
    return { section, items: rows }
  })
  return [...groups, { section: undefined, items: items.filter(row => !assigned.has(row.id)) }]
}

export function customerRows(
  menu: Menu,
  itemFor: (id: string) => Pick<KitchenItem, 'name' | 'description'> | undefined,
  currency?: string,
  sectionId?: string | null,
) {
  const rows = []
  for (const { section, items } of menuGroups(menu)) {
    for (const [index, row] of items.entries()) {
      const item = itemFor(row.item_id)
      const { price, options, extras } = row
      // Validate the entire Menu even when Studio previews a single section.
      if (!item?.name.trim() || (!currency && (price !== undefined || options || extras))) return null
      if (sectionId !== undefined && (section?.id ?? null) !== sectionId) continue
      rows.push({
        name: row.name ?? item.name,
        description: item.description,
        ...(price !== undefined && { price }),
        ...(options && { options: options.map(({ name, description, price }) =>
          ({ name, price, ...(description && { description }) })) }),
        ...(extras && { extras: extras.map(({ name, price }) => ({ name, price })) }),
        ...(section && index === 0 && {
          heading: section.name,
          ...(section.description && { sectionDescription: section.description }),
        }),
      })
    }
  }
  return rows
}

export type CustomerRow = NonNullable<ReturnType<typeof customerRows>>[number]
