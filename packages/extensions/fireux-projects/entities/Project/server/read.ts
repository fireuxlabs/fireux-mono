// packages/extensions/fireux-projects/entities/Project/server/read.ts
import type { DocumentSnapshot } from 'firebase-admin/firestore'
import { readWorkspaceEntityCollection, readWorkspaceEntityDetail, requireWorkspaceEntity } from 'fireux-workspace/server/read'
import { createError, getRouterParam, type H3Event } from 'h3'
import type { Project } from './project.model'

export const projectWorkspace = { appId: 'fireux-app', type: 'project', collection: 'projects' } as const

function toProjectResponse(snapshot: DocumentSnapshot, uid: string) {
  const project = snapshot.data()
  // Deny conflicts until existing Project ownership and references are reconciled.
  if (!project || project.owner_id !== uid) return null
  const { name, description } = project
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return null
  return { id: snapshot.id, name, description } satisfies Omit<Project, 'owner_id'> & { id: string }
}

export async function readProjectCollection(event: H3Event) {
  const scope = await requireWorkspaceEntity(event, projectWorkspace)
  const docs = await readWorkspaceEntityCollection(scope)
  return docs.flatMap(doc => toProjectResponse(doc, scope.uid) ?? [])
}

export async function readProjectDetail(event: H3Event) {
  const scope = await requireWorkspaceEntity(event, projectWorkspace)
  const id = getRouterParam(event, 'projectId', { decode: true })
  const project = toProjectResponse(await readWorkspaceEntityDetail(scope, id), scope.uid)
  if (!project) throw createError({ statusCode: 404, statusMessage: 'Project not found' })
  return project
}
