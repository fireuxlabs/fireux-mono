// packages/extensions/fireux-businesses/entities/Business/server/create.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { BusinessCreate, BusinessRead } from '../shared/business.model'

export function createBusiness(db: Firestore, transaction: Transaction, input: BusinessCreate): BusinessRead {
  const result = readEntityFields(input)
  if ('error' in result || !result.changes.name) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a valid Business name and description.' })
  }
  const document = { name: result.changes.name, description: result.changes.description ?? '' }
  const reference = db.collection('businesses').doc()
  transaction.create(reference, document)
  return { id: reference.id, ...document }
}
