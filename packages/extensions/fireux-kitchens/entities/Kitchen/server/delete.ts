// packages/extensions/fireux-kitchens/entities/Kitchen/server/delete.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'

export async function deleteKitchen(db: Firestore, transaction: Transaction, id: string): Promise<void> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Kitchen ID' })
  const kitchen = db.collection('kitchens').doc(id)
  const current = await transaction.get(kitchen)
  if (!current.exists) throw createError({ statusCode: 404 })
  if (current.get('identity.logo') != null || current.get('logo_image') != null) throw createError({ statusCode: 409 })

  for (const name of ['items', 'menus', 'orders', 'shift-entries', 'menu-uploads']) {
    const children = await transaction.get(kitchen.collection(name).select().limit(1))
    if (!children.empty) throw createError({ statusCode: 409 })
  }
  if ((await kitchen.listCollections()).length) throw createError({ statusCode: 409 })

  // Historical Driver links include inactive entries absent from the active ID list.
  for (const group of ['app-state', 'drivers']) {
    const drivers = await transaction.get(db.collectionGroup(group).select('active_kitchen_ids', 'kitchen_links'))
    for (const driver of drivers.docs) {
      const { active_kitchen_ids: ids = [], kitchen_links: links = [] } = driver.data()
      if (!Array.isArray(ids) || ids.some(value => !isFirestoreDocumentId(value) || value === id) ||
        !Array.isArray(links) || links.some(link => !isFirestoreDocumentId(link?.kitchen_id) || link.kitchen_id === id)) {
        throw createError({ statusCode: 409 })
      }
    }
  }
  transaction.delete(kitchen)
}
