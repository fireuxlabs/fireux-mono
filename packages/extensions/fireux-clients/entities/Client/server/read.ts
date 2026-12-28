// packages/extensions/fireux-clients/entities/Client/server/read.ts
import type { DocumentSnapshot, Transaction } from 'firebase-admin/firestore'
import {
  readWorkspaceEntityCollection, readWorkspaceEntityDetail,
  requireWorkspaceEntity, type WorkspaceEntityScope,
} from 'fireux-workspace/server/read'
import { createError, getRouterParam, type H3Event } from 'h3'
import type { Client } from '../shared/client.model'

export function requireClientWorkspace(event: H3Event) {
  return requireWorkspaceEntity(event, { type: 'client', collection: 'clients' })
}

function toClientResponse(snapshot: DocumentSnapshot) {
  const { name, description } = snapshot.data() ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: snapshot.id, name, description } satisfies Client & { id: string }
}

export async function readClientCollection(event: H3Event) {
  const scope = await requireClientWorkspace(event)
  const root = isEntityEmulator(event) ? await entityEmulatorRoot(event, scope.uid) : undefined
  const docs = root
    ? (await root.collection('clients').get()).docs
    : await readWorkspaceEntityCollection(scope)
  return docs.flatMap(doc => toClientResponse(doc) ?? [])
}

export async function readClientDetail(scope: WorkspaceEntityScope, transaction?: Transaction) {
  const id = getRouterParam(scope.event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400 })
  if (isEntityEmulator(scope.event)) {
    const root = await entityEmulatorRoot(scope.event, scope.uid, transaction)
    const reference = root.collection('clients').doc(id)
    const snapshot = transaction ? await transaction.get(reference) : await reference.get()
    return toClientDetail(snapshot)
  }
  return toClientDetail(await readWorkspaceEntityDetail(scope, id, transaction))
}

function toClientDetail(snapshot: DocumentSnapshot) {
  const client = toClientResponse(snapshot)
  if (!client) throw createError({ statusCode: 404, statusMessage: 'Client not found' })
  return { reference: snapshot.ref, client }
}
