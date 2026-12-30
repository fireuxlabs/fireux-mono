// packages/extensions/fireux-projects/entities/Project/server/update.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { ProjectRead, ProjectUpdate } from '../shared/project.model'
import { toProjectRead } from './read'

export async function updateProject(db: Firestore, transaction: Transaction, id: string, input: ProjectUpdate): Promise<ProjectRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Project ID' })
  const result = readEntityFields(input)
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })

  const reference = db.collection('projects').doc(id)
  const current = toProjectRead(await transaction.get(reference))
  if (!current) throw createError({ statusCode: 404 })
  transaction.update(reference, result.changes)
  return { ...current, ...result.changes }
}
