// packages/extensions/fireux-kitchens/entities/Item/server/create.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'

export async function createItem(
  _kitchenRef: DocumentReference,
  _transaction: Transaction,
  _input: unknown,
): Promise<never> {
  throw createError({ statusCode: 503 })
}
