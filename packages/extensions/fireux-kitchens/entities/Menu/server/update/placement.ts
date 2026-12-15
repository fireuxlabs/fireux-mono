// packages/extensions/fireux-kitchens/entities/Menu/server/update/placement.ts
import type { DocumentSnapshot, Transaction } from 'firebase-admin/firestore'
import { isCurrency } from 'fireux-core/currency'
import { isItemPrice } from 'fireux-core/item'
import { createError } from 'h3'
import type { Menu } from '../menu.model'

export async function placementChanges(
  transaction: Transaction,
  kitchen: DocumentSnapshot,
  menu: Menu,
  snapshot: DocumentSnapshot,
  input: Record<string, unknown>,
) {
  const { action, itemId, direction, price } = input
  if (!isFirestoreDocumentId(itemId)) {
    throw createError({ statusCode: 400, statusMessage: 'Choose a Kitchen Item.' })
  }
  const index = menu.items.findIndex(placement => placement.item_id === itemId)
  // Apply array edits to the stored placements so unrelated fields survive.
  const storedItems = [...snapshot.get('items')]
  if (action === 'add') {
    if (index !== -1) return null
    const item = await transaction.get(kitchen.ref.collection('items').doc(itemId))
    if (!item.exists || (item.get('kitchen_id') != null && item.get('kitchen_id') !== kitchen.id)) {
      throw createError({ statusCode: 404, statusMessage: 'Kitchen Item not found.' })
    }
    const placement = { item_id: itemId }
    storedItems.push(placement)
  } else {
    if (index === -1) throw createError({ statusCode: 404, statusMessage: 'Menu placement not found.' })
    switch (action) {
      case 'remove':
        if (menu.public_menu_enabled && storedItems.length === 1) {
          throw createError({ statusCode: 409, statusMessage: 'Withdraw the Menu before removing its last Item.' })
        }
        storedItems.splice(index, 1)
        break
      case 'move': {
        if (direction !== 'up' && direction !== 'down') {
          throw createError({ statusCode: 400, statusMessage: 'Choose a move direction.' })
        }
        const target = index + (direction === 'up' ? -1 : 1)
        if (target < 0 || target >= storedItems.length) return null
        storedItems.splice(target, 0, ...storedItems.splice(index, 1))
        break
      }
      case 'price':
        if (price !== null && !isItemPrice(price)) {
          throw createError({ statusCode: 400, statusMessage: 'Enter a non-negative price with up to two decimals.' })
        }
        if (price !== null && !isCurrency(kitchen.get('currency'))) {
          throw createError({ statusCode: 409, statusMessage: 'Set the Kitchen currency before pricing Items.' })
        }
        if (price === null) {
          delete storedItems[index].price
        } else {
          storedItems[index].price = price
        }
        break
      default:
        throw createError({ statusCode: 400, statusMessage: 'Choose a Menu change.' })
    }
  }
  return { items: storedItems }
}
