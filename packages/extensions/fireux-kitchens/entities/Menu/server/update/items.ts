// packages/extensions/fireux-kitchens/entities/Menu/server/update/items.ts
import { isDeepStrictEqual } from 'node:util'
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
  const { action, itemId, menuItemId, fields: values } = input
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

  if (action === 'price' || (action === 'editMenuItem' && 'changes' in input)) {
    const changes = action === 'price' ? { price: input.price } : input.changes
    if (!changes || typeof changes !== 'object' || Array.isArray(changes) || !Object.keys(changes).length ||
      Object.keys(changes).some(key => !['name', 'price', 'options', 'extras', 'sectionIds'].includes(key))) {
      throw createError({ statusCode: 400, statusMessage: 'Check the offering changes.' })
    }
    if (action === 'editMenuItem' && ('price' in changes || 'options' in changes || 'extras' in changes)) {
      const expected = readMenuItemFields(input.expected)
      const current = readMenuItemFields(row)
      // Alternatives replace the single price. Extras can change independently.
      if (!expected || !current ||
        (('price' in changes || 'options' in changes) &&
          (expected.price !== current.price || !isDeepStrictEqual(expected.options, current.options))) ||
        ('extras' in changes && !isDeepStrictEqual(expected.extras, current.extras))) {
        throw createError({ statusCode: 409, statusMessage: 'Pricing changed. Reload the Menu and try again.' })
      }
    }
    if ('name' in changes) {
      if (changes.name === null) delete row.name
      else {
        const name = typeof changes.name === 'string' && changes.name.trim()
        if (!name || name.length > 80) throw createError({ statusCode: 400, statusMessage: 'Check the offering name.' })
        row.name = name
      }
    }
    if ('options' in changes || 'extras' in changes) {
      if (!currency) throw createError({ statusCode: 409, statusMessage: 'Set a currency first.' })
      for (const key of ['options', 'extras'] as const) {
        if (!Object.hasOwn(changes, key)) continue
        const value = Reflect.get(changes, key)
        if (value === null) delete row[key]
        else {
          const choices = readMenuItemFields({ [key]: value })?.[key]
          if (!choices) throw createError({ statusCode: 400, statusMessage: 'Check names and prices.' })
          row[key] = choices
        }
      }
      if (row.options && 'options' in changes) {
        if ('price' in changes) throw createError({ statusCode: 400, statusMessage: 'Choose one pricing mode.' })
        delete row.price
      }
    }
    if ('price' in changes) {
      const { price } = changes
      if (row.options) throw createError({ statusCode: 409, statusMessage: 'This offering uses named options.' })
      if (price !== null && !isPrice(price)) {
        throw createError({ statusCode: 400, statusMessage: 'Enter a non-negative price with up to two decimals.' })
      }
      if (price !== null && !currency) throw createError({ statusCode: 409, statusMessage: 'Set the Kitchen currency first.' })
      if (action === 'price' && price === null && row.price === undefined) return null
      if (price === null) delete row.price
      else row.price = price
    }
    if ('sectionIds' in changes) placeMenuItem(sections, row.id, changes.sectionIds)
    return 'sectionIds' in changes ? { items, sections } : { items }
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
