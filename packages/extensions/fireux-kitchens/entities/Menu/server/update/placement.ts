// packages/extensions/fireux-kitchens/entities/Menu/server/update/placement.ts
import type { DocumentSnapshot, Transaction } from 'firebase-admin/firestore'
import { isCurrency } from 'fireux-core/currency'
import { isItemPrice } from 'fireux-core/item'
import { createError } from 'h3'
import { isDefaultMenu } from '../../shared/defaults'
import type { Menu } from '../../shared/menu.model'

export async function placementChanges(
  transaction: Transaction,
  kitchen: DocumentSnapshot,
  menu: Menu & { id: string },
  snapshot: DocumentSnapshot,
  input: Record<string, unknown>,
) {
  const { action, itemId, direction, price } = input
  if (!isFirestoreDocumentId(itemId)) {
    throw createError({ statusCode: 400, statusMessage: 'Choose a Kitchen Item.' })
  }
  const automatic = isDefaultMenu(menu.id)
  if (automatic && (action === 'add' || action === 'remove')) {
    throw createError({ statusCode: 409, statusMessage: 'Default Menu membership follows Item category.' })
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
      case 'assign': {
        const { sectionId } = input
        if (sectionId !== null && !menu.sections?.some(section => section.id === sectionId)) {
          throw createError({ statusCode: 409, statusMessage: 'Choose an existing section.' })
        }
        const row = storedItems.find(row => row.item_id === itemId)
        if (sectionId === null) {
          if (row) delete row.section_id
        } else if (row) row.section_id = sectionId
        else storedItems.push({ item_id: itemId, section_id: sectionId })
        break
      }
      case 'move': {
        if (direction !== 'up' && direction !== 'down') {
          throw createError({ statusCode: 400, statusMessage: 'Choose a move direction.' })
        }
        const step = direction === 'up' ? -1 : 1
        let target = index + step
        while (menu.items[target] && menu.items[target]!.section_id !== menu.items[index]!.section_id) {
          target += step
        }
        if (target < 0 || target >= menu.items.length) return null
        // Only explicit moves pin an ordered prefix. Keep dormant rows in their slots.
        let slot = index
        let other = target
        if (automatic) {
          const positions = new Map<string, number>(storedItems.map((row, i) => [row.item_id, i]))
          for (const row of menu.items.slice(0, Math.max(index, target) + 1)) {
            if (!positions.has(row.item_id)) positions.set(row.item_id, storedItems.push(row) - 1)
          }
          slot = positions.get(itemId)!
          other = positions.get(menu.items[target]!.item_id)!
        }
        const moved = storedItems[slot]
        storedItems[slot] = storedItems[other]
        storedItems[other] = moved
        break
      }
      case 'price': {
        if (price !== null && !isItemPrice(price)) {
          throw createError({ statusCode: 400, statusMessage: 'Enter a non-negative price with up to two decimals.' })
        }
        if (price !== null && !isCurrency(kitchen.get('currency'))) {
          throw createError({ statusCode: 409, statusMessage: 'Set the Kitchen currency before pricing Items.' })
        }
        const row = automatic ? storedItems.find(row => row.item_id === itemId) : storedItems[index]
        if (!row) {
          if (price === null) return null
          storedItems.push({ item_id: itemId, price })
        } else if (price === null) {
          delete row.price
        } else {
          row.price = price
        }
        break
      }
      default:
        throw createError({ statusCode: 400, statusMessage: 'Choose a Menu change.' })
    }
  }
  return { items: storedItems }
}
