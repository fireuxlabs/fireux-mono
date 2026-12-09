// packages/extensions/fireux-kitchens/entities/Menu/server/manage.ts
import type { DocumentReference } from 'firebase-admin/firestore'
import { isCurrency } from 'fireux-core/currency'
import { isItemPrice } from 'fireux-core/item'
import { createError } from 'h3'
import type { MenuDocument } from '../shared/menu.model'
import { projectItem } from '../../Kitchen/records/Item/shared/item.model'
import { requireKitchenManager } from '../../Kitchen/server/access'

type NativeMenu = MenuDocument & { status: 'draft' | 'published' }

export function isNativeMenu(data: unknown): data is NativeMenu {
  if (!data || typeof data !== 'object') return false
  const menu = data as Record<string, unknown>
  return ((menu.status === 'draft' && menu.visible === false) ||
    (menu.status === 'published' && menu.visible === true)) && menu.format === undefined &&
    typeof menu.name === 'string' && typeof menu.description === 'string' && Array.isArray(menu.items)
}

export async function readManagedMenu(kitchen: DocumentReference, id: string) {
  const data = (await kitchen.collection('menus').doc(id).get()).data()
  if (!isNativeMenu(data)) throw createError({ statusCode: 404, statusMessage: 'Menu not found.' })
  return { id, name: data.name, description: data.description, visible: data.visible, items: data.items }
}

export async function createMenuDraft(kitchen: DocumentReference, uid: string, input: unknown) {
  const name = (input as { name?: unknown } | null)?.name
  if (typeof name !== 'string' || !name.trim() || name.trim().length > 80) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a Menu name of up to 80 characters.' })
  }

  const draft: NativeMenu = { name: name.trim(), description: '', status: 'draft', visible: false, items: [] }
  const reference = kitchen.collection('menus').doc()
  await kitchen.firestore.runTransaction(async (transaction) => {
    await requireKitchenManager(kitchen, uid, transaction)
    transaction.create(reference, draft)
  })
  return { id: reference.id }
}

export async function changeManagedMenu(kitchen: DocumentReference, uid: string, id: string, input: unknown) {
  const { action, itemId, direction, price } = (input ?? {}) as Record<string, unknown>
  const reference = kitchen.collection('menus').doc(id)

  return await kitchen.firestore.runTransaction(async (transaction) => {
    const owner = await requireKitchenManager(kitchen, uid, transaction)
    const data = (await transaction.get(reference)).data()
    if (!isNativeMenu(data)) throw createError({ statusCode: 404, statusMessage: 'Menu not found.' })

    if (action === 'publish' || action === 'unpublish') {
      const visible = action === 'publish'
      transaction.update(reference, { visible, status: visible ? 'published' : 'draft' })
      return { id, name: data.name, description: data.description, visible, items: data.items }
    }

    if (typeof itemId !== 'string' || !isFirestoreDocumentId(itemId)) {
      throw createError({ statusCode: 400, statusMessage: 'Choose a Kitchen Item.' })
    }
    const items = [...data.items]
    const index = items.findIndex(item => item.item_id === itemId)
    if (action === 'add') {
      if (index === -1) {
        const snapshot = await transaction.get(kitchen.collection('items').doc(itemId))
        const record = snapshot.data()
        if (!record || (record.kitchen_id != null && record.kitchen_id !== kitchen.id)) {
          throw createError({ statusCode: 404, statusMessage: 'Kitchen Item not found.' })
        }
        const item = projectItem(itemId, record)
        if (!item.name) throw createError({ statusCode: 409, statusMessage: 'The Kitchen Item needs a name.' })
        items.push({
          item_id: itemId, name: item.name,
          ...(item.description && { description: item.description }),
          ...(item.image && { image: item.image }),
        })
      }
    } else {
      const item = items[index]
      if (!item) throw createError({ statusCode: 404, statusMessage: 'Menu placement not found.' })
      switch (action) {
        case 'remove':
          items.splice(index, 1)
          break
        case 'move': {
          if (direction !== 'up' && direction !== 'down') {
            throw createError({ statusCode: 400, statusMessage: 'Choose a move direction.' })
          }
          const target = index + (direction === 'up' ? -1 : 1)
          if (items[target]) {
            items.splice(index, 1)
            items.splice(target, 0, item)
          }
          break
        }
        case 'price': {
          if (price !== null && !isItemPrice(price)) {
            throw createError({ statusCode: 400, statusMessage: 'Enter a non-negative price with up to two decimals.' })
          }
          if (price !== null && !isCurrency(owner.get('currency'))) {
            throw createError({ statusCode: 409, statusMessage: 'Set the Kitchen currency before pricing Items.' })
          }
          const placement = { ...item }
          if (price === null) delete placement.price
          else placement.price = price
          items[index] = placement
          break
        }
        default:
          throw createError({ statusCode: 400, statusMessage: 'Choose a Menu action.' })
      }
    }

    transaction.update(reference, { items })
    return { id, name: data.name, description: data.description, visible: data.visible, items }
  })
}
