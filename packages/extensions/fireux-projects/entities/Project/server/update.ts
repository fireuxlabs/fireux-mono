// packages/extensions/fireux-projects/entities/Project/server/update.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { readProjectDetail } from './read'

export async function updateProject(reference: DocumentReference, transaction: Transaction, input: unknown) {
  const { project } = await readProjectDetail(reference, transaction)
  const result = readEntityFields(input)
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })
  const { changes } = result
  transaction.update(reference, changes)
  return { ...project, ...changes }
}
