// packages/extensions/fireux-kitchens/entities/Kitchen/server/create.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { Kitchen } from '../shared/kitchen.model'

export function createKitchen(db: Firestore, transaction: Transaction, input: unknown) {
  const result = readEntityFields(input)
  if ('error' in result || !result.changes.name) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a valid Kitchen name and description.' })
  }
  const document: Kitchen = { name: result.changes.name, description: result.changes.description ?? '' }
  const reference = db.collection('kitchens').doc()
  transaction.create(reference, document)
  return { id: reference.id, ...document }
}
