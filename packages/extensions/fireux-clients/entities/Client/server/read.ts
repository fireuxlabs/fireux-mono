// packages/extensions/fireux-clients/entities/Client/server/read.ts
import type { DocumentReference, DocumentSnapshot, Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { ClientRead } from '../shared/client.model'

function toClientRead(doc: DocumentSnapshot): ClientRead | undefined {
  const { name, description } = doc.data() ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: doc.id, name, description }
}

export async function readClientCollection(db: Firestore): Promise<ClientRead[]> {
  const { docs } = await db.collection('clients').select('name', 'description').get()
  return docs.flatMap(doc => toClientRead(doc) ?? [])
}

export async function readClientDetail(reference: DocumentReference, transaction?: Transaction): Promise<ClientRead> {
  // Private operations stay parked even when ordinary Detail is available.
  if (transaction) throw createError({ statusCode: 503 })
  const [doc] = await reference.firestore.getAll(reference, { fieldMask: ['name', 'description'] })
  const client = doc && toClientRead(doc)
  if (!client) throw createError({ statusCode: 404 })
  return client
}
