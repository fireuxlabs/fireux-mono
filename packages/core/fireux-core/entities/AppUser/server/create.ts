import type { DocumentReference, Transaction } from 'firebase-admin/firestore'

export function createAppUser(
  transaction: Transaction,
  app: DocumentReference,
  uid: string,
  fields: Record<string, unknown>,
) {
  transaction.create(app.collection('users').doc(uid), fields)
}
