// packages/core/fireux-core/entities/AppUser/server/read.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'

export async function readAppUser(app: DocumentReference, uid: string, transaction?: Transaction) {
  const membership = app.collection('users').doc(uid)
  const snapshot = transaction ? await transaction.get(membership) : await membership.get()

  return snapshot.exists ? snapshot : undefined
}
