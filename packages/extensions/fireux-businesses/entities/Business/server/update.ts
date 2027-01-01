// packages/extensions/fireux-businesses/entities/Business/server/update.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { BusinessRead, BusinessUpdate } from '../shared/business.model'
import { toBusinessRead } from './read'

export async function updateBusiness(db: Firestore, transaction: Transaction, id: string, input: BusinessUpdate): Promise<BusinessRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Business ID' })
  const result = readEntityFields(input)
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })

  const reference = db.collection('businesses').doc(id)
  const current = toBusinessRead(await transaction.get(reference))
  if (!current) throw createError({ statusCode: 404 })
  transaction.update(reference, result.changes)
  return { ...current, ...result.changes }
}
