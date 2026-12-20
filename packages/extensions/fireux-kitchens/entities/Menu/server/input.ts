// packages/extensions/fireux-kitchens/entities/Menu/server/input.ts
import { isItemPrice } from 'fireux-core/item'
import type { ItemOption, MenuItemFields } from '../shared/menu.model'

function choices(value: unknown, options: boolean) {
  if (!Array.isArray(value) || !value.length) return null
  const ids = new Set<string>()
  const rows: ItemOption[] = []
  for (const row of value) {
    if (!isFirestoreDocumentId(row?.id) || ids.has(row.id) || !isItemPrice(row.price)) return null
    const name = typeof row.name === 'string' && row.name.trim()
    if (!name || name.length > 80) return null
    if (row.description !== undefined && (!options || typeof row.description !== 'string' || row.description.length > 500)) return null
    ids.add(row.id)
    const description = row.description?.trim()
    rows.push({ id: row.id, name, price: row.price, ...(description && { description }) })
  }
  return rows
}

// Reads and writes share the same three pricing states. Extras never supply a base price.
export function readMenuItemFields(value: unknown): MenuItemFields | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null
  const { name, price, options, extras } = value as Record<string, unknown>
  const fields: MenuItemFields = {}
  if (name !== undefined) {
    if (typeof name !== 'string' || !name.trim() || name.trim().length > 80) return null
    fields.name = name.trim()
  }
  if (price !== undefined) {
    if (!isItemPrice(price) || options !== undefined) return null
    fields.price = price
  }
  if (options !== undefined) {
    const rows = choices(options, true)
    if (!rows) return null
    fields.options = rows
  }
  if (extras !== undefined) {
    const rows = choices(extras, false)
    if (!rows) return null
    fields.extras = rows
  }
  return fields
}
