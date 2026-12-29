// packages/extensions/fireux-clients/entities/Client/server/delete.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { readClientDetail } from './read'

export async function deleteClient(reference: DocumentReference, transaction: Transaction) {
  await readClientDetail(reference, transaction)
  transaction.delete(reference)
}
