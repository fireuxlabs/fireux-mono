// packages/extensions/fireux-projects/entities/Project/server/delete.ts
import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'

export async function deleteProject(db: Firestore, id: string): Promise<void> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Project ID' })
  await db.collection('projects').doc(id).delete()
}
