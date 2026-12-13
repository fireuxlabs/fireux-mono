// packages/extensions/fireux-kitchens/entities/Menu/server/update.ts
import type { DocumentReference } from 'firebase-admin/firestore'
import { isCurrency } from 'fireux-core/currency'
import { isItemPrice } from 'fireux-core/item'
import { createError } from 'h3'
import { readCustomerItems } from './public'
import { projectKitchen, readKitchen } from '../../Kitchen/server/read'
import { projectMenu } from './read'
import { readMenuIdentity } from './validation'

export async function updateMenu(kitchen: DocumentReference, uid: string, id: string, input: unknown, signInProvider?: string) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw createError({ statusCode: 400, statusMessage: 'Provide a Menu change.' })
  }
  const { action, itemId, direction, price, ...identity } = input as Record<string, unknown>
  const reference = kitchen.collection('menus').doc(id)

  return kitchen.firestore.runTransaction(async (transaction) => {
    const kitchenSnapshot = await readKitchen(kitchen, uid, transaction)
    const snapshot = await transaction.get(reference)
    const menu = projectMenu(id, snapshot.data())
    if (!menu) throw createError({ statusCode: 404, statusMessage: 'Menu not found.' })

    if (action === 'publish' || action === 'withdraw') {
      if (Object.keys(input).length !== 1) {
        throw createError({ statusCode: 400, statusMessage: 'Provide only the publication action.' })
      }
      const published = action === 'publish'
      if (published && (!signInProvider || signInProvider === 'anonymous')) {
        throw createError({ statusCode: 403, statusMessage: 'Sign in before publishing.' })
      }
      if (published && !menu.items.length) {
        throw createError({ statusCode: 409, statusMessage: 'Add an Item before publishing.' })
      }
      if (published) {
        const venue = projectKitchen(kitchenSnapshot)
        if (!venue) throw createError({ statusCode: 404, statusMessage: 'Kitchen not found.' })
        const items = await readCustomerItems(transaction, kitchen, menu, venue.currency)
        if (!items) throw createError({ statusCode: 409, statusMessage: 'Check the Menu Items and Kitchen currency.' })
      }
      transaction.update(reference, { public_menu_enabled: published })
      return { ...menu, public_menu_enabled: published }
    }

    if (action === 'edit') {
      if ('itemId' in input || 'direction' in input || 'price' in input ||
        Object.keys(identity).some(field => field !== 'name' && field !== 'description')) {
        throw createError({ statusCode: 400, statusMessage: 'Provide Menu identity changes.' })
      }
      const changes = readMenuIdentity(identity)
      if (!Object.keys(changes).length) throw createError({ statusCode: 400, statusMessage: 'Provide a Menu change.' })
      transaction.update(reference, changes)
      return { ...menu, ...changes }
    }

    if (!isFirestoreDocumentId(itemId)) {
      throw createError({ statusCode: 400, statusMessage: 'Choose a Kitchen Item.' })
    }
    const index = menu.items.findIndex(placement => placement.item_id === itemId)
    // Apply array edits to the stored placements so unrelated fields survive.
    const storedItems = [...snapshot.get('items')]
    if (action === 'add') {
      if (index !== -1) return menu
      const item = await transaction.get(kitchen.collection('items').doc(itemId))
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
          if (target < 0 || target >= storedItems.length) return menu
          storedItems.splice(target, 0, ...storedItems.splice(index, 1))
          break
        }
        case 'price':
          if (price !== null && !isItemPrice(price)) {
            throw createError({ statusCode: 400, statusMessage: 'Enter a non-negative price with up to two decimals.' })
          }
          if (price !== null && !isCurrency(kitchenSnapshot.get('currency'))) {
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

    const changes = { items: storedItems }
    transaction.update(reference, changes)
    return projectMenu(id, { ...menu, ...changes })!
  })
}
