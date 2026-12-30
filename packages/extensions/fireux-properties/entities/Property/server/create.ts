// packages/extensions/fireux-properties/entities/Property/server/create.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { PropertyCreate, PropertyRead } from '../shared/property.model'

export function createProperty(db: Firestore, transaction: Transaction, input: PropertyCreate): PropertyRead {
  const result = readEntityFields(input)
  if ('error' in result || !result.changes.name) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a valid Property name and description.' })
  }
  const document = { name: result.changes.name, description: result.changes.description ?? '' }
  const reference = db.collection('properties').doc()
  transaction.create(reference, document)
  return { id: reference.id, ...document }
}
