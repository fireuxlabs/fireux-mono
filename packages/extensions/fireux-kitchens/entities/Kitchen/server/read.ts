// packages/extensions/fireux-kitchens/entities/Kitchen/server/read.ts
import type { DocumentSnapshot, Transaction } from 'firebase-admin/firestore'
import {
  readWorkspaceEntityCollection, readWorkspaceEntityDetail, requireWorkspaceEntity, type WorkspaceEntityScope,
} from 'fireux-workspace/server/read'
import { createError, getRouterParam, type H3Event } from 'h3'
import type { Kitchen } from '../shared/kitchen.model'
import { readKitchenIdentity } from './identity'

export function requireKitchenWorkspace(event: H3Event) {
  return requireWorkspaceEntity(event, { type: 'kitchen', collection: 'kitchens' })
}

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

export async function readKitchenCollection(event: H3Event) {
  const scope = await requireKitchenWorkspace(event)
  const root = isEntityEmulator(event) ? await entityEmulatorRoot(event, scope.uid) : undefined
  const docs = root
    ? (await root.collection('kitchens').get()).docs
    : await readWorkspaceEntityCollection(scope)
  return docs.flatMap(doc => projectKitchen(doc) ?? [])
}

export async function readKitchenDetail(scope: WorkspaceEntityScope, transaction?: Transaction) {
  const id = getRouterParam(scope.event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400 })
  if (isEntityEmulator(scope.event)) {
    const root = await entityEmulatorRoot(scope.event, scope.uid, transaction)
    const reference = root.collection('kitchens').doc(id)
    const snapshot = transaction ? await transaction.get(reference) : await reference.get()
    return toKitchenDetail(snapshot)
  }
  return toKitchenDetail(await readWorkspaceEntityDetail(scope, id, transaction))
}

function toKitchenDetail(snapshot: DocumentSnapshot) {
  const kitchen = projectKitchen(snapshot)
  if (!kitchen) throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  return { reference: snapshot.ref, kitchen }
}
