// packages/extensions/fireux-kitchens/entities/Kitchen/server/parent.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'

export async function requireKitchenParent(kitchen: DocumentReference, transaction: Transaction, fieldMask: string[] = []) {
  if (!isFirestoreDocumentId(kitchen.id) || kitchen.parent.path !== 'kitchens') {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Kitchen reference' })
  }
  const [parent] = await transaction.getAll(kitchen, { fieldMask })
  if (!parent?.exists) throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  return parent
}
