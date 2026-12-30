// packages/extensions/fireux-kitchens/entities/Menu/server/delete.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { requireKitchenParent } from '../../Kitchen/server/parent'
import { kitchenMenus, menuFields, toMenuRead } from './read'

export async function deleteMenu(kitchen: DocumentReference, transaction: Transaction, id: string): Promise<void> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Menu ID' })
  await requireKitchenParent(kitchen, transaction)
  const reference = kitchenMenus(kitchen).doc(id)
  const snapshot = await transaction.get(reference)
  const menu = toMenuRead(snapshot)
  if (!menu) throw createError({ statusCode: 404, statusMessage: 'Menu not found' })

  // Only ordinary empty drafts are eligible. Preserve unknown or historical associations.
  const fields = snapshot.data()
  if (fields?.published !== false || (fields.public_menu_enabled !== undefined && fields.public_menu_enabled !== false) ||
    menu.itemCount || menu.sectionCount || Object.keys(fields).some(key => !menuFields.includes(key))) {
    throw createError({ statusCode: 409, statusMessage: 'Menu is in use.' })
  }

  const [parent] = await transaction.getAll(kitchen, { fieldMask: ['menus.primary_menu_id'] })
  if (!parent?.exists) throw createError({ statusCode: 404 })
  const primary = parent.get('menus.primary_menu_id')
  if (primary !== undefined && (!isFirestoreDocumentId(primary) || primary === id)) throw createError({ statusCode: 409 })

  // Historical section entries can survive a missing section document.
  for (const dependency of [
    reference.collection('sections'),
    kitchen.firestore.collectionGroup('items').where('kitchen_id', '==', kitchen.id).where('menu_id', '==', id),
    kitchen.collection('menu-uploads').where('menu_id', '==', id),
    kitchen.firestore.collection('products').where('metadata.kitchen_id', '==', kitchen.id).where('metadata.menu_id', '==', id),
  ]) {
    if (!(await transaction.get(dependency.select().limit(1))).empty) throw createError({ statusCode: 409 })
  }
  if ((await reference.listCollections()).length) throw createError({ statusCode: 409 })
  transaction.delete(reference, { lastUpdateTime: snapshot.updateTime })
}
