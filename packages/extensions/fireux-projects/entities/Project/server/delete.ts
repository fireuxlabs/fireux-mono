// packages/extensions/fireux-projects/entities/Project/server/delete.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { readProjectDetail } from './read'

export async function deleteProject(reference: DocumentReference, transaction: Transaction) {
  await readProjectDetail(reference, transaction)
  transaction.delete(reference)
}
