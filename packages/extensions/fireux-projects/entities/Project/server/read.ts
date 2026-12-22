// packages/extensions/fireux-projects/entities/Project/server/read.ts
import type { WorkspaceEntity } from 'fireux-workspace/entity'
import type { DocumentSnapshot, Transaction } from 'firebase-admin/firestore'
import {
  readWorkspaceEntityCollection, readWorkspaceEntityDetail,
  requireWorkspaceEntity, type WorkspaceEntityScope,
} from 'fireux-workspace/server/read'
import { createError, getRouterParam, type H3Event } from 'h3'

export function requireProjectWorkspace(event: H3Event) {
  return requireWorkspaceEntity(event, { type: 'project', collection: 'projects' })
}

function toProjectResponse(snapshot: DocumentSnapshot) {
  const { name, description } = snapshot.data() ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: snapshot.id, name, description } satisfies WorkspaceEntity & { id: string }
}

export async function readProjectCollection(event: H3Event) {
  const scope = await requireProjectWorkspace(event)
  const docs = await readWorkspaceEntityCollection(scope)
  return docs.flatMap(doc => toProjectResponse(doc) ?? [])
}

export async function readProjectDetail(scope: WorkspaceEntityScope, transaction?: Transaction) {
  const id = getRouterParam(scope.event, 'id', { decode: true })
  const snapshot = await readWorkspaceEntityDetail(scope, id, transaction)
  const project = toProjectResponse(snapshot)
  if (!project) throw createError({ statusCode: 404, statusMessage: 'Project not found' })
  return { reference: snapshot.ref, project }
}
