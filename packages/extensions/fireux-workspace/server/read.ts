// packages/extensions/fireux-workspace/server/read.ts
import type { Transaction } from 'firebase-admin/firestore'
import { requireActiveApp } from 'fireux-core/server/app'
import { readAppUser } from 'fireux-core/server/app-user'
import { createError, setResponseHeader, type H3Event } from 'h3'

export type WorkspaceRef = {
  type: string
  id: string
}

function isWorkspaceRef(value: unknown): value is WorkspaceRef {
  if (!value || typeof value !== 'object' || Array.isArray(value) || Object.keys(value).length !== 2) return false
  const { type, id } = value as Record<string, unknown>
  return typeof type === 'string' && /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(type)
    && isFirestoreDocumentId(id)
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

// Only the owning server supplies the App, reference type and collection.
export async function requireWorkspaceEntity(
  event: H3Event,
  entity: { appId: string; type: string; collection: string },
) {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  if (useRuntimeConfig(event).public.fireux?.appId !== entity.appId) {
    throw createError({ statusCode: 404, statusMessage: 'Workspace unavailable' })
  }
  const { uid, signInProvider } = await requireFirebaseUser(event)
  const collection = useFirestoreServer(event).collection(entity.collection)
  return { event, uid, signInProvider, type: entity.type, collection }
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
