// packages/extensions/fireux-kitchens/entities/Kitchen/server/delete.ts
import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'

export async function deleteKitchen(db: Firestore, id: string): Promise<void> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Kitchen ID' })
  await db.collection('kitchens').doc(id).delete()
}
