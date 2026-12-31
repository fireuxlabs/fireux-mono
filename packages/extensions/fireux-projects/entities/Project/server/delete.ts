// packages/extensions/fireux-projects/entities/Project/server/delete.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'

export async function deleteProject(db: Firestore, transaction: Transaction, id: string): Promise<void> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Project ID' })
  const project = db.collection('projects').doc(id)
  const current = await transaction.get(project)
  if (!current.exists) throw createError({ statusCode: 404 })
  if (current.get('identity.logo') != null) throw createError({ statusCode: 409 })
  const linked = await transaction.get(db.collection('ecosystems').where('project_id', '==', id).select().limit(1))
  if (!linked.empty || (await project.listCollections()).length) throw createError({ statusCode: 409 })
  transaction.delete(project)
}
