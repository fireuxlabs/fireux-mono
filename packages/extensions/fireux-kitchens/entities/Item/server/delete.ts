// packages/extensions/fireux-kitchens/entities/Item/server/delete.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { requireKitchenParent } from '../../Kitchen/server/parent'
import { readScopedItem } from './read'

export async function deleteItem(kitchen: DocumentReference, transaction: Transaction, id: string): Promise<void> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Item ID' })
  await requireKitchenParent(kitchen, transaction)
  const reference = kitchen.collection('items').doc(id)
  const snapshot = await transaction.get(reference)
  if (!readScopedItem(snapshot, kitchen.id)) throw createError({ statusCode: 404, statusMessage: 'Item not found' })
  if (snapshot.get('image.revision') != null) throw createError({ statusCode: 409, statusMessage: 'Remove the Item photo first.' })

  const menus = await transaction.get(kitchen.collection('menus').select('items'))
  for (const menu of menus.docs) {
    const items = menu.get('items')
    if (!Array.isArray(items) || items.some(row => !isFirestoreDocumentId(row?.id) ||
      !isFirestoreDocumentId(row.item_id) || row.item_id === id || 'section_id' in row)) {
      throw createError({ statusCode: 409, statusMessage: 'Check Menu references before deleting this Item.' })
    }
    // Historical Menus can also reference Items under sections/{sectionId}/items.
    const sections = await transaction.get(menu.ref.collection('sections').select().limit(1))
    if (!sections.empty) throw createError({ statusCode: 409, statusMessage: 'Check historical Menu sections.' })
  }
  // Historical entries can outlive their parent Menu or section.
  const entries = await transaction.get(kitchen.firestore.collectionGroup('items')
    .where('kitchen_id', '==', kitchen.id).where('item_id', '==', id).select().limit(1))
  if (!entries.empty || (await reference.listCollections()).length) throw createError({ statusCode: 409 })
  transaction.delete(reference, { lastUpdateTime: snapshot.updateTime })
}
