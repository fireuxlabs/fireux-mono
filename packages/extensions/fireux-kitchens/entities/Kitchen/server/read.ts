// packages/extensions/fireux-kitchens/entities/Kitchen/server/read.ts
import type { DocumentReference, DocumentSnapshot, Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { KitchenRead } from '../shared/kitchen.model'

function toKitchenRead(doc: DocumentSnapshot): KitchenRead | undefined {
  const { name, description } = doc.data() ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: doc.id, name, description }
}

export async function readKitchenCollection(db: Firestore): Promise<KitchenRead[]> {
  const { docs } = await db.collection('kitchens').select('name', 'description').get()
  return docs.flatMap(doc => toKitchenRead(doc) ?? [])
}

export async function readKitchenDetail(reference: DocumentReference, transaction?: Transaction): Promise<KitchenRead> {
  // Private operations stay parked even when ordinary Detail is available.
  if (transaction) throw createError({ statusCode: 503 })
  const [doc] = await reference.firestore.getAll(reference, { fieldMask: ['name', 'description'] })
  const kitchen = doc && toKitchenRead(doc)
  if (!kitchen) throw createError({ statusCode: 404 })
  return kitchen
}
