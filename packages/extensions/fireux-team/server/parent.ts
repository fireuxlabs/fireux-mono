// packages/extensions/fireux-team/server/parent.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { createError, getRouterParam, type H3Event } from 'h3'

export async function teamCollection(event: H3Event, uid: string, db: Firestore, transaction: Transaction) {
  const { workspace: type, workspaceCollection } = useAppConfig().app
  const id = getRouterParam(event, 'id', { decode: true })
  if (getRouterParam(event, 'type') !== type || !isFirestoreDocumentId(id) || !isFirestoreDocumentId(workspaceCollection)) {
    throw createError({ statusCode: 404 })
  }
  const { refs } = await readAppParticipation(event, uid, transaction)
  if (!refs.some(ref => ref.type === type && ref.id === id)) throw createError({ statusCode: 404 })
  const parent = db.collection(workspaceCollection).doc(id)
  const [snapshot] = await transaction.getAll(parent, { fieldMask: [] })
  if (!snapshot?.exists) throw createError({ statusCode: 404 })
  return parent.collection('team-members')
}
