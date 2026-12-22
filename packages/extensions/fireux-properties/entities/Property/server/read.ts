// packages/extensions/fireux-properties/entities/Property/server/read.ts
import type { WorkspaceEntity } from 'fireux-workspace/entity'
import type { DocumentSnapshot, Transaction } from 'firebase-admin/firestore'
import {
  readWorkspaceEntityDetail,
  requireWorkspaceEntity, type WorkspaceEntityScope,
} from 'fireux-workspace/server/read'
import { createError, getRouterParam, type H3Event } from 'h3'

export function requirePropertyWorkspace(event: H3Event) {
  return requireWorkspaceEntity(event, { type: 'property', collection: 'properties' })
}

function toPropertyResponse(snapshot: DocumentSnapshot) {
  const { name, description } = snapshot.data() ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: snapshot.id, name, description } satisfies WorkspaceEntity & { id: string }
}

export async function readPropertyDetail(scope: WorkspaceEntityScope, transaction?: Transaction) {
  const id = getRouterParam(scope.event, 'id', { decode: true })
  const snapshot = await readWorkspaceEntityDetail(scope, id, transaction)
  const property = toPropertyResponse(snapshot)
  if (!property) throw createError({ statusCode: 404, statusMessage: 'Property not found' })
  return { reference: snapshot.ref, property }
}
