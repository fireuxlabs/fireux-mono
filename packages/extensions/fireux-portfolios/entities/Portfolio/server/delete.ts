// packages/extensions/fireux-portfolios/entities/Portfolio/server/delete.ts
import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'

export async function deletePortfolio(db: Firestore, id: string): Promise<void> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Portfolio ID' })
  await db.collection('portfolios').doc(id).delete()
}
