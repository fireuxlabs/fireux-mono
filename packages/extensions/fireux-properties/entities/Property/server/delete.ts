// packages/extensions/fireux-properties/entities/Property/server/delete.ts
import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'

export async function deleteProperty(db: Firestore, id: string): Promise<void> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Property ID' })
  await db.collection('properties').doc(id).delete()
}
