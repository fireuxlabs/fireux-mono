// packages/extensions/fireux-clients/entities/Client/server/read.ts
import type { DocumentReference, DocumentSnapshot, Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { Client } from '../shared/client.model'

function toClientResponse(snapshot: DocumentSnapshot) {
  const { name, description } = snapshot.data() ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: snapshot.id, name, description } satisfies Client & { id: string }
}

export async function readClientCollection(db: Firestore, ids: string[]) {
  if (!ids.length) return []
  const collection = db.collection('clients')
  const docs = await db.getAll(...ids.map(id => collection.doc(id)))
  return docs.flatMap(doc => toClientResponse(doc) ?? [])
}

export async function readClientDetail(reference: DocumentReference, transaction?: Transaction) {
  const snapshot = transaction ? await transaction.get(reference) : await reference.get()
  const client = toClientResponse(snapshot)
  if (!client) throw createError({ statusCode: 404, statusMessage: 'Client not found' })
  return { reference, client }
}
