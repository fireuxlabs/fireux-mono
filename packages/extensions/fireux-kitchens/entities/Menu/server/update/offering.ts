// packages/extensions/fireux-kitchens/entities/Menu/server/update/offering.ts
import { randomUUID } from 'node:crypto'
import type { DocumentSnapshot, Transaction } from 'firebase-admin/firestore'
import { isCurrency } from 'fireux-core/currency'
import { isItemPrice } from 'fireux-core/item'
import { createError } from 'h3'
import { isDefaultMenu } from '../../shared/defaults'
import type { Menu, MenuItem, MenuSection } from '../../shared/menu.model'
import { offeringFields } from '../input'
import { moveOffering, placeOffering } from './section'

export async function offeringChanges(
  transaction: Transaction,
  kitchen: DocumentSnapshot,
  menu: Menu & { id: string },
  snapshot: DocumentSnapshot,
  input: Record<string, unknown>,
) {
  const { action, itemId, menuItemId, price, fields: values } = input
  const automatic = isDefaultMenu(menu.id)
  // Edit the original arrays so dormant offerings and unrelated metadata survive.
  const items: MenuItem[] = snapshot.get('items')
  const sections: MenuSection[] = snapshot.get('sections') ?? []
  if (action === 'add') {
    if (automatic) throw createError({ statusCode: 409, statusMessage: 'Default Menus follow Item categories.' })
    if (!isFirestoreDocumentId(itemId)) throw createError({ statusCode: 400, statusMessage: 'Choose a Kitchen Item.' })
    if (items.some(row => row.item_id === itemId)) return null
    const item = await transaction.get(kitchen.ref.collection('items').doc(itemId))
    if (!item.exists || (item.get('kitchen_id') != null && item.get('kitchen_id') !== kitchen.id)) {
      throw createError({ statusCode: 404, statusMessage: 'Kitchen Item not found.' })
    }
    items.push({ id: randomUUID(), item_id: itemId })
    return { items }
  }

  if (!isFirestoreDocumentId(menuItemId)) throw createError({ statusCode: 400, statusMessage: 'Choose an offering.' })
  const active = menu.items.find(row => row.id === menuItemId)
  if (!active) throw createError({ statusCode: 404, statusMessage: 'Offering no longer on this Menu.' })
  if (action === 'move') return moveOffering(menu, items, sections, active, input)

  if (action === 'remove') {
    if (automatic && !items.some(row => row.item_id === active.item_id && row.id !== active.id)) {
      throw createError({ statusCode: 409, statusMessage: 'Keep one offering for this category Item.' })
    }
    if (menu.public_menu_enabled && items.length === 1) {
      throw createError({ statusCode: 409, statusMessage: 'Withdraw the Menu before removing its last offering.' })
    }
    placeOffering(sections, active.id, [])
    return { items: items.filter(row => row.id !== active.id), sections }
  }

  const stored = items.find(row => row.id === active.id)
  const row = stored ?? { ...active }
  const currency = isCurrency(kitchen.get('currency'))
  if (action === 'price') {
    if (row.options) throw createError({ statusCode: 409, statusMessage: 'Edit the option prices for this offering.' })
    if (price !== null && !isItemPrice(price)) {
      throw createError({ statusCode: 400, statusMessage: 'Enter a non-negative price with up to two decimals.' })
    }
    if (price !== null && !currency) throw createError({ statusCode: 409, statusMessage: 'Set the Kitchen currency first.' })
    if (price === null && row.price === undefined) return null
    if (price === null) delete row.price
    else row.price = price
    if (!stored) items.push(row)
    return { items }
  }

  if (action !== 'editOffering' && action !== 'addOffering') {
    throw createError({ statusCode: 400, statusMessage: 'Choose a Menu change.' })
  }
  const fields = offeringFields(values)
  if (!fields || !values || Object.keys(values).some(key => !['name', 'price', 'options', 'extras'].includes(key))) {
    throw createError({ statusCode: 400, statusMessage: 'Check the offering name, options and prices.' })
  }
  if (!currency && (fields.price !== undefined || fields.options || fields.extras)) {
    throw createError({ statusCode: 409, statusMessage: 'Set the Kitchen currency first.' })
  }
  // A second sale pins the original implicit offering too.
  if (!stored) items.push(row)
  if (action === 'addOffering') {
    const additional = { id: randomUUID(), item_id: row.item_id, ...fields }
    items.push(additional)
    placeOffering(sections, additional.id, input.sectionIds)
  } else {
    delete row.name
    delete row.price
    delete row.options
    delete row.extras
    Object.assign(row, fields)
    placeOffering(sections, row.id, input.sectionIds)
  }
  return { items, sections }
}
