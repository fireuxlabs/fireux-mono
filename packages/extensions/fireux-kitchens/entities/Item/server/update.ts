// packages/extensions/fireux-kitchens/entities/Item/server/update.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'

export async function updateItem(
  _kitchenRef: DocumentReference,
  _transaction: Transaction,
  _id: string,
  _input: unknown,
): Promise<never> {
  throw createError({ statusCode: 503 })
}
