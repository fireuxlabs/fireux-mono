// packages/extensions/fireux-properties/entities/Property/server/delete.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { readPropertyDetail } from './read'

export async function deleteProperty(reference: DocumentReference, transaction: Transaction) {
  await readPropertyDetail(reference, transaction)
  transaction.delete(reference)
}
