// packages/extensions/fireux-properties/entities/Property/server/read.ts
import type { DocumentSnapshot, Transaction } from 'firebase-admin/firestore'
import {
  readWorkspaceEntityCollection, readWorkspaceEntityDetail,
  requireWorkspaceEntity, type WorkspaceEntityScope,
} from 'fireux-workspace/server/read'
import { createError, getRouterParam, type H3Event } from 'h3'
import type { Property } from '../shared/property.model'

export function requirePropertyWorkspace(event: H3Event) {
  return requireWorkspaceEntity(event, { type: 'property', collection: 'properties' })
}

function toPropertyResponse(snapshot: DocumentSnapshot) {
  const { name, description } = snapshot.data() ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: snapshot.id, name, description } satisfies Property & { id: string }
}

export async function readPropertyCollection(event: H3Event) {
  const scope = await requirePropertyWorkspace(event)
  const docs = await readWorkspaceEntityCollection(scope)
  return docs.flatMap(doc => toPropertyResponse(doc) ?? [])
}

export async function readPropertyDetail(scope: WorkspaceEntityScope, transaction?: Transaction) {
  const id = getRouterParam(scope.event, 'id', { decode: true })
  const snapshot = await readWorkspaceEntityDetail(scope, id, transaction)
  const property = toPropertyResponse(snapshot)
  if (!property) throw createError({ statusCode: 404, statusMessage: 'Property not found' })
  return { reference: snapshot.ref, property }
}
