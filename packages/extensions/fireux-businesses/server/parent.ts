// packages/extensions/fireux-businesses/server/parent.ts
import type { DocumentReference, Firestore, Transaction } from 'firebase-admin/firestore'
import { createError, getRouterParam, type H3Event } from 'h3'

export function customerParent(event: H3Event, db: Firestore) {
  const type = event.path.split('/')[2]
  const id = getRouterParam(event, 'id', { decode: true })
  if ((type !== 'project' && type !== 'business') || !isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const parent = db.collection(type === 'project' ? 'projects' : 'businesses').doc(id)
  return { type, parent }
}

export async function requireCustomerParent(parent: DocumentReference, transaction: Transaction) {
  if (!['projects', 'businesses'].includes(parent.parent.path) || !isFirestoreDocumentId(parent.id)) {
    throw createError({ statusCode: 400 })
  }
  const [snapshot] = await transaction.getAll(parent, { fieldMask: [] })
  if (!snapshot?.exists) throw createError({ statusCode: 404 })
}
