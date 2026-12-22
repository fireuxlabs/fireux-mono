// packages/extensions/fireux-workspace/server/read.ts
import type { Transaction } from 'firebase-admin/firestore'
import { requireActiveApp } from 'fireux-core/server/app'
import { readAppUser } from 'fireux-core/server/app-user'
import { createError, setResponseHeader, type H3Event } from 'h3'

export type WorkspaceRef = {
  type: string
  id: string
}

function isWorkspaceType(type: unknown): type is string {
  return typeof type === 'string' && /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(type)
}

function isWorkspaceRef(value: unknown): value is WorkspaceRef {
  if (!value || typeof value !== 'object' || Array.isArray(value) || Object.keys(value).length !== 2) return false
  const { type, id } = value as Record<string, unknown>
  return isWorkspaceType(type) && isFirestoreDocumentId(id)
}

function readWorkspaceRefs(value: unknown): WorkspaceRef[] {
  if (value === undefined) return []
  if (!Array.isArray(value) || !value.every(isWorkspaceRef)) {
    throw createError({ statusCode: 409, statusMessage: 'Invalid Workspace references' })
  }
  return value.map(({ type, id }) => ({ type, id }))
}

export async function readWorkspace(event: H3Event, uid: string, transaction?: Transaction) {
  const app = await requireActiveApp(event, transaction)
  const member = await readAppUser(app, uid, transaction)
  return { app, member, refs: readWorkspaceRefs(member?.get('myWorkspaces')) }
}

export function requireWorkspaceBinding(event: H3Event) {
  const config = useRuntimeConfig(event)
  const binding = config.fireux?.workspace
  if (!binding?.appId || binding.appId !== config.public.fireux?.appId
    || !isWorkspaceType(binding.type) || typeof binding.canCreate !== 'boolean') {
    throw createError({ statusCode: 404, statusMessage: 'Workspace unavailable' })
  }
  return binding
}

export async function requireWorkspaceEntity(
  event: H3Event,
  entity: { type: string; collection: string },
) {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const binding = requireWorkspaceBinding(event)
  if (binding.type !== entity.type) {
    throw createError({ statusCode: 404, statusMessage: 'Workspace unavailable' })
  }
  const { uid, signInProvider } = await requireFirebaseUser(event)
  const collection = useFirestoreServer(event).collection(entity.collection)
  return { event, uid, signInProvider, type: entity.type, collection, canCreate: binding.canCreate }
}

export type WorkspaceEntityScope = Awaited<ReturnType<typeof requireWorkspaceEntity>>

export async function readWorkspaceEntityCollection(scope: WorkspaceEntityScope) {
  const { event, uid, type, collection } = scope
  const { refs } = await readWorkspace(event, uid)
  const ids = new Set(refs.filter(ref => ref.type === type).map(ref => ref.id))
  if (!ids.size) return []
  return collection.firestore.getAll(...Array.from(ids, id => collection.doc(id)))
}

export async function readWorkspaceEntityDetail(scope: WorkspaceEntityScope, id: unknown, transaction?: Transaction) {
  if (!isFirestoreDocumentId(id)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Workspace Entity ID' })
  }
  const { event, uid, type, collection } = scope
  const { refs } = await readWorkspace(event, uid, transaction)
  if (!refs.some(ref => ref.type === type && ref.id === id)) {
    throw createError({ statusCode: 404, statusMessage: 'Workspace Entity not found' })
  }
  const document = collection.doc(id)
  return transaction ? transaction.get(document) : document.get()
}
