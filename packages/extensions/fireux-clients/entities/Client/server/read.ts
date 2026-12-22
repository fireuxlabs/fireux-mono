// packages/extensions/fireux-clients/entities/Client/server/read.ts
import type { WorkspaceEntity } from 'fireux-workspace/entity'
import type { DocumentSnapshot, Transaction } from 'firebase-admin/firestore'
import {
  readWorkspaceEntityDetail,
  requireWorkspaceEntity, type WorkspaceEntityScope,
} from 'fireux-workspace/server/read'
import { createError, getRouterParam, type H3Event } from 'h3'

export function requireClientWorkspace(event: H3Event) {
  return requireWorkspaceEntity(event, { type: 'client', collection: 'clients' })
}

function toClientResponse(snapshot: DocumentSnapshot) {
  const { name, description } = snapshot.data() ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: snapshot.id, name, description } satisfies WorkspaceEntity & { id: string }
}

export async function readClientDetail(scope: WorkspaceEntityScope, transaction?: Transaction) {
  const id = getRouterParam(scope.event, 'id', { decode: true })
  const snapshot = await readWorkspaceEntityDetail(scope, id, transaction)
  const client = toClientResponse(snapshot)
  if (!client) throw createError({ statusCode: 404, statusMessage: 'Client not found' })
  return { reference: snapshot.ref, client }
}
