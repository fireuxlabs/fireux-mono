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
  const docs = await readWorkspaceEntityCollection(scope)
  return docs.flatMap(doc => toClientResponse(doc) ?? [])
}

export async function readClientDetail(scope: WorkspaceEntityScope, transaction?: Transaction) {
  const id = getRouterParam(scope.event, 'id', { decode: true })
  const snapshot = await readWorkspaceEntityDetail(scope, id, transaction)
  const client = toClientResponse(snapshot)
  if (!client) throw createError({ statusCode: 404, statusMessage: 'Client not found' })
  return { reference: snapshot.ref, client }
}
