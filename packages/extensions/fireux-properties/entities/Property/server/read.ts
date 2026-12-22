// packages/extensions/fireux-properties/entities/Property/server/read.ts
import type { DocumentSnapshot } from 'firebase-admin/firestore'
import {
  readWorkspaceEntityCollection, readWorkspaceEntityDetail, requireWorkspaceEntity,
} from 'fireux-workspace/server/read'
import { createError, getRouterParam, type H3Event } from 'h3'
import type { Property } from './property.model'

export function requirePropertyWorkspace(event: H3Event) {
  return requireWorkspaceEntity(event, { type: 'property', collection: 'properties' })
}

function projectProperty(snapshot: DocumentSnapshot): (Property & { id: string }) | undefined {
  const data = snapshot.data()
  if (!data) return
  const { name, description, identity } = data
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  if (identity === undefined && 'owner_id' in data) return
  if (identity !== undefined && (!identity || typeof identity !== 'object' || Array.isArray(identity))) return
  return { id: snapshot.id, name, description }
}

export async function readPropertyCollection(event: H3Event) {
  const scope = await requirePropertyWorkspace(event)
  const docs = await readWorkspaceEntityCollection(scope)
  return docs.flatMap(doc => projectProperty(doc) ?? [])
}

export async function readPropertyDetail(event: H3Event) {
  const scope = await requirePropertyWorkspace(event)
  const id = getRouterParam(event, 'id', { decode: true })
  const property = projectProperty(await readWorkspaceEntityDetail(scope, id))
  if (!property) throw createError({ statusCode: 404, statusMessage: 'Property not found' })
  return property
}
