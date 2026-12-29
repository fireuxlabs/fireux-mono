// packages/extensions/fireux-kitchens/entities/Menu/server/update.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { readScopedMenu } from './read'

export async function updateMenu(kitchenRef: DocumentReference, transaction: Transaction, id: string, input: unknown) {
  const { snapshot, menu } = await readScopedMenu(kitchenRef, id, transaction)
  const result = readEntityFields(input)
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })
  transaction.update(snapshot.ref, result.changes)
  return { ...menu, ...result.changes }
}
