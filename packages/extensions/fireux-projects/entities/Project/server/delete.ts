// packages/extensions/fireux-projects/entities/Project/server/delete.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'

export async function deleteProject(_reference: DocumentReference, _transaction: Transaction): Promise<never> {
  throw createError({ statusCode: 503 })
}
