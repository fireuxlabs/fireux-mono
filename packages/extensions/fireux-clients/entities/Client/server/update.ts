// packages/extensions/fireux-clients/entities/Client/server/update.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'

export async function updateClient(
  _reference: DocumentReference,
  _transaction: Transaction,
  _input: unknown,
): Promise<never> {
  throw createError({ statusCode: 503 })
}
