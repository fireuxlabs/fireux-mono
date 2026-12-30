// packages/extensions/fireux-portfolios/entities/Portfolio/server/update.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'

export async function updatePortfolio(
  _reference: DocumentReference,
  _transaction: Transaction,
  _input: unknown,
): Promise<never> {
  throw createError({ statusCode: 503 })
}
