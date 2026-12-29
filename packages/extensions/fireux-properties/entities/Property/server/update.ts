// packages/extensions/fireux-properties/entities/Property/server/update.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { readPropertyDetail } from './read'

export async function updateProperty(reference: DocumentReference, transaction: Transaction, input: unknown) {
  const { property } = await readPropertyDetail(reference, transaction)
  const result = readEntityFields(input)
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })
  const { changes } = result
  transaction.update(reference, changes)
  return { ...property, ...changes }
}
