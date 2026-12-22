// packages/extensions/fireux-kitchens/entities/Menu/server/update/items.ts
import { randomUUID } from 'node:crypto'
import type { DocumentReference, DocumentSnapshot, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { isPrice } from '../../../Kitchen/shared/price'
import type { MenuItem, MenuSection } from '../../shared/menu.model'
import { readMenuItemFields } from '../input'
import { moveMenuItem, placeMenuItem } from './sections'

export function assignItem(items: MenuItem[], itemId: string) {
  if (items.some(row => row.item_id === itemId)) return null
  return { items: [...items, { id: randomUUID(), item_id: itemId }] }
}

export async function menuItemChanges(
  transaction: Transaction,
  kitchen: DocumentReference,
  snapshot: DocumentSnapshot,
  input: Record<string, unknown>,
  currency: string | undefined,
) {
  const { action, itemId, menuItemId, price, fields: values } = input
  const items: MenuItem[] = snapshot.get('items')
  const sections: MenuSection[] = snapshot.get('sections') ?? []
  if (action === 'add') {
    if (!isFirestoreDocumentId(itemId)) throw createError({ statusCode: 400, statusMessage: 'Choose a Kitchen Item.' })
    const changes = assignItem(items, itemId)
    if (!changes) return null
    const item = await transaction.get(kitchen.collection('items').doc(itemId))
    if (!item.exists || (item.get('kitchen_id') != null && item.get('kitchen_id') !== kitchen.id)) {
      throw createError({ statusCode: 404, statusMessage: 'Kitchen Item not found.' })
    }
    return changes
  }

  if (!isFirestoreDocumentId(menuItemId)) throw createError({ statusCode: 400, statusMessage: 'Choose a MenuItem.' })
  const row = items.find(item => item.id === menuItemId)
  if (!row) throw createError({ statusCode: 404, statusMessage: 'MenuItem not found.' })
  if (action === 'move') return moveMenuItem(items, sections, row, input)

  if (action === 'remove') {
    placeMenuItem(sections, row.id, [])
    return { items: items.filter(item => item.id !== row.id), sections }
  }

  if (action === 'price') {
    if (row.options) throw createError({ statusCode: 409, statusMessage: 'Edit the option prices for this MenuItem.' })
    if (price !== null && !isPrice(price)) {
      throw createError({ statusCode: 400, statusMessage: 'Enter a non-negative price with up to two decimals.' })
    }
    if (price !== null && !currency) throw createError({ statusCode: 409, statusMessage: 'Set the Kitchen currency first.' })
    if (price === null && row.price === undefined) return null
    if (price === null) delete row.price
    else row.price = price
    return { items }
  }

  if (action !== 'editMenuItem' && action !== 'addMenuItem') {
    throw createError({ statusCode: 400, statusMessage: 'Choose a Menu change.' })
  }
  const fields = readMenuItemFields(values)
  if (!fields || !values || Object.keys(values).some(key => !['name', 'price', 'options', 'extras'].includes(key))) {
    throw createError({ statusCode: 400, statusMessage: 'Check the MenuItem name, options and prices.' })
  }
  if (!currency && (fields.price !== undefined || fields.options || fields.extras)) {
    throw createError({ statusCode: 409, statusMessage: 'Set the Kitchen currency first.' })
  }
  if (action === 'addMenuItem') {
    const additional = { id: randomUUID(), item_id: row.item_id, ...fields }
    items.push(additional)
    placeMenuItem(sections, additional.id, input.sectionIds)
  } else {
    delete row.name
    delete row.price
    delete row.options
    delete row.extras
    Object.assign(row, fields)
    placeMenuItem(sections, row.id, input.sectionIds)
  }
  return { items, sections }
}
