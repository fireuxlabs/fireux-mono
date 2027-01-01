// packages/extensions/fireux-agencies/entities/Agency/server/create.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { AgencyCreate, AgencyRead } from '../shared/agency.model'

export function createAgency(db: Firestore, transaction: Transaction, input: AgencyCreate): AgencyRead {
  const result = readEntityFields(input)
  if ('error' in result || !result.changes.name) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a valid Agency name and description.' })
  }
  const document = { name: result.changes.name, description: result.changes.description ?? '' }
  const reference = db.collection('agencies').doc()
  transaction.create(reference, document)
  return { id: reference.id, ...document }
}
