// packages/extensions/fireux-properties/entities/Property/server/read.ts
import type { DocumentReference, DocumentSnapshot, Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { Property } from '../shared/property.model'

function toPropertyResponse(snapshot: DocumentSnapshot) {
  const { name, description } = snapshot.data() ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: snapshot.id, name, description } satisfies Property & { id: string }
}

export async function readPropertyCollection(db: Firestore, ids: string[]) {
  if (!ids.length) return []
  const collection = db.collection('properties')
  const docs = await db.getAll(...ids.map(id => collection.doc(id)))
  return docs.flatMap(doc => toPropertyResponse(doc) ?? [])
}

export async function readPropertyDetail(reference: DocumentReference, transaction?: Transaction) {
  const snapshot = transaction ? await transaction.get(reference) : await reference.get()
  const property = toPropertyResponse(snapshot)
  if (!property) throw createError({ statusCode: 404, statusMessage: 'Property not found' })
  return { reference, property }
}
