// packages/extensions/fireux-kitchens/entities/Item/server/delete.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { kitchenMenus } from '../../Menu/server/read'
import { createError } from 'h3'
import { readKitchenDetail } from '../../Kitchen/server/read'

export async function deleteItem(kitchenRef: DocumentReference, transaction: Transaction, id: string) {
  const { reference } = await readKitchenDetail(kitchenRef, transaction)
  const doc = await transaction.get(reference.collection('items').doc(id))
  if (!doc.exists || (doc.get('kitchen_id') != null && doc.get('kitchen_id') !== reference.id)) {
    throw createError({ statusCode: 404 })
  }
  const menus = await transaction.get(kitchenMenus(reference).select('items'))
  if (menus.docs.some(menu => {
    const items = menu.get('items')
    return !Array.isArray(items) || items.some(row => row?.item_id === id)
  })) {
    throw createError({ statusCode: 409, statusMessage: 'Item is in use.' })
  }
  transaction.delete(doc.ref)
}
