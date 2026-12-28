// packages/extensions/fireux-projects/entities/Project/server/read.ts
import type { DocumentSnapshot, Transaction } from 'firebase-admin/firestore'
import {
  readWorkspaceEntityCollection, readWorkspaceEntityDetail,
  requireWorkspaceEntity, type WorkspaceEntityScope,
} from 'fireux-workspace/server/read'
import { createError, getRouterParam, type H3Event } from 'h3'
import type { Project } from '../shared/project.model'

export function requireProjectWorkspace(event: H3Event) {
  return requireWorkspaceEntity(event, { type: 'project', collection: 'projects' })
}

function toProjectResponse(snapshot: DocumentSnapshot) {
  const { name, description } = snapshot.data() ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: snapshot.id, name, description } satisfies Project & { id: string }
}

export async function readProjectCollection(event: H3Event) {
  const scope = await requireProjectWorkspace(event)
  const root = isEntityEmulator(event) ? await entityEmulatorRoot(event, scope.uid) : undefined
  const docs = root
    ? (await root.collection('projects').get()).docs
    : await readWorkspaceEntityCollection(scope)
  return docs.flatMap(doc => toProjectResponse(doc) ?? [])
}

export async function readProjectDetail(scope: WorkspaceEntityScope, transaction?: Transaction) {
  const id = getRouterParam(scope.event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400 })
  if (isEntityEmulator(scope.event)) {
    const root = await entityEmulatorRoot(scope.event, scope.uid, transaction)
    const reference = root.collection('projects').doc(id)
    const snapshot = transaction ? await transaction.get(reference) : await reference.get()
    return toProjectDetail(snapshot)
  }
  return toProjectDetail(await readWorkspaceEntityDetail(scope, id, transaction))
}

function toProjectDetail(snapshot: DocumentSnapshot) {
  const project = toProjectResponse(snapshot)
  if (!project) throw createError({ statusCode: 404, statusMessage: 'Project not found' })
  return { reference: snapshot.ref, project }
}
