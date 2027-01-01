// packages/extensions/fireux-projects/entities/Project/server/update.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { identityPatch } from 'fireux-workspace/server/identity'
import { projectIdentityFields, type ProjectRead, type ProjectUpdate } from '../shared/project.model'
import { toProjectRead } from './read'

export async function updateProject(db: Firestore, transaction: Transaction, id: string, input: ProjectUpdate): Promise<ProjectRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Project ID' })
  const reference = db.collection('projects').doc(id)
  const doc = await transaction.get(reference)
  const current = toProjectRead(doc)
  if (!current) throw createError({ statusCode: 404 })
  const { changes, patch } = identityPatch(input, projectIdentityFields, doc)
  transaction.update(reference, patch)
  return { ...current, ...changes }
}
