// packages/extensions/fireux-agencies/entities/Agency/server/read.ts
import { readWorkspaceEntityDetail, requireWorkspaceEntity } from 'fireux-workspace/server/read'
import { createError, getRouterParam, type H3Event } from 'h3'
import type { Agency } from './agency.model'

export function requireAgencyWorkspace(event: H3Event) {
  return requireWorkspaceEntity(event, { type: 'agency', collection: 'agencies' })
}

export async function readAgencyDetail(event: H3Event) {
  const scope = await requireAgencyWorkspace(event)
  const id = getRouterParam(event, 'id', { decode: true })
  const snapshot = await readWorkspaceEntityDetail(scope, id)
  const { name, description } = snapshot.data() ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') {
    throw createError({ statusCode: 404, statusMessage: 'Agency not found' })
  }
  return { id: snapshot.id, name, description } satisfies Agency & { id: string }
}
