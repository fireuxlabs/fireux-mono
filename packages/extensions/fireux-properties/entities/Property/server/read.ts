// packages/extensions/fireux-properties/entities/Property/server/read.ts
import type { DocumentReference, DocumentSnapshot, Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { PropertyRead } from '../shared/property.model'

function toPropertyRead(doc: DocumentSnapshot): PropertyRead | undefined {
  const { name, description } = doc.data() ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: doc.id, name, description }
}

export async function readPropertyCollection(db: Firestore): Promise<PropertyRead[]> {
  const { docs } = await db.collection('properties').select('name', 'description').get()
  return docs.flatMap(doc => toPropertyRead(doc) ?? [])
}

export async function readPropertyDetail(reference: DocumentReference, transaction?: Transaction): Promise<PropertyRead> {
  // Private operations stay parked even when ordinary Detail is available.
  if (transaction) throw createError({ statusCode: 503 })
  const [doc] = await reference.firestore.getAll(reference, { fieldMask: ['name', 'description'] })
  const property = doc && toPropertyRead(doc)
  if (!property) throw createError({ statusCode: 404 })
  return property
}
