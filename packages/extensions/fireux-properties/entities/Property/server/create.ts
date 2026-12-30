// packages/extensions/fireux-properties/entities/Property/server/create.ts
import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { PropertyCreate, PropertyRead } from '../shared/property.model'

export async function createProperty(db: Firestore, input: PropertyCreate): Promise<PropertyRead> {
  const result = readEntityFields(input)
  if ('error' in result || !result.changes.name) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a valid Property name and description.' })
  }
  const document = { name: result.changes.name, description: result.changes.description ?? '' }
  const reference = await db.collection('properties').add(document)
  return { id: reference.id, ...document }
}
