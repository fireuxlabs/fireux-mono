// packages/extensions/fireux-clients/entities/Client/server/update.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { readClientDetail } from './read'

export async function updateClient(reference: DocumentReference, transaction: Transaction, input: unknown) {
  const { client } = await readClientDetail(reference, transaction)
  const result = readEntityFields(input)
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })
  const { changes } = result
  transaction.update(reference, changes)
  return { ...client, ...changes }
}
