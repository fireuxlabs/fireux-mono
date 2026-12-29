// packages/extensions/fireux-kitchens/entities/Kitchen/server/read.ts
import type { DocumentReference, DocumentSnapshot, Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { Kitchen } from '../shared/kitchen.model'
import { readKitchenIdentity } from './identity'

export function projectKitchen(snapshot: DocumentSnapshot) {
  const kitchen = snapshot.data()
  if (!kitchen) return null
  const { name, description } = kitchen
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return null

  return {
    id: snapshot.id, name, description,
    identity: readKitchenIdentity(kitchen),
    menus: { hello: 'world', translation: kitchen.menus?.translation === true },
  } satisfies Kitchen & { id: string }
}

export async function readKitchenCollection(db: Firestore, ids: string[]) {
  if (!ids.length) return []
  const collection = db.collection('kitchens')
  const docs = await db.getAll(...ids.map(id => collection.doc(id)))
  return docs.flatMap(doc => projectKitchen(doc) ?? [])
}

export async function readKitchenDetail(reference: DocumentReference, transaction?: Transaction) {
  const snapshot = transaction ? await transaction.get(reference) : await reference.get()
  const kitchen = projectKitchen(snapshot)
  if (!kitchen) throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  return { reference, kitchen }
}
