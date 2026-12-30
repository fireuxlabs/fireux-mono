// packages/extensions/fireux-kitchens/entities/Item/server/delete.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'

export async function deleteItem(
  _kitchenRef: DocumentReference,
  _transaction: Transaction,
  _id: string,
): Promise<never> {
  throw createError({ statusCode: 503 })
}
