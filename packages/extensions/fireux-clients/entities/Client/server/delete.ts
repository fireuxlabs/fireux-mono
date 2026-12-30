// packages/extensions/fireux-clients/entities/Client/server/delete.ts
import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'

export async function deleteClient(db: Firestore, id: string): Promise<void> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Client ID' })
  await db.collection('clients').doc(id).delete()
}
