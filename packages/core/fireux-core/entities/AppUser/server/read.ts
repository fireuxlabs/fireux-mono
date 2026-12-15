// packages/core/fireux-core/entities/AppUser/server/read.ts
import type { Transaction } from 'firebase-admin/firestore'
import { createError, setResponseHeader, type H3Event } from 'h3'
import { isFirestoreDocumentId } from '../../../server/utils/firestore-document-id'
import { requireFirebaseUser } from '../../../server/utils/firebase'
import { configuredApp, requireActiveApp } from '../../App/server/read'
import type { WorkspaceReference } from './app-user.model'

export async function requireAppUserScope(event: H3Event) {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const { app, ecosystemId } = configuredApp(event)
  return { app, ecosystemId, membership: app.collection('users').doc(uid) }
}

export async function readAppUser(
  { app, ecosystemId, membership }: Awaited<ReturnType<typeof requireAppUserScope>>,
  transaction?: Transaction,
) {
  const reader = transaction ?? app.firestore
  const [appSnapshot, memberSnapshot] = await reader.getAll(app, membership)
  if (transaction && (!appSnapshot || !memberSnapshot)) {
    throw createError({ statusCode: 503, statusMessage: 'Could not verify App membership' })
  }
  requireActiveApp(appSnapshot?.data(), ecosystemId)

  const data = memberSnapshot?.data()
  if (!data) return

  const { myWorkspaces } = data
  if (!Array.isArray(myWorkspaces) || !myWorkspaces.every(isWorkspaceReference)) {
    throw createError({ statusCode: 409, statusMessage: 'Invalid stored AppUser Workspace references' })
  }

  return { appId: app.id, uid: membership.id, myWorkspaces: myWorkspaces.map(({ type, id }) => ({ type, id })) }
}

function isWorkspaceReference(value: unknown): value is WorkspaceReference {
  if (typeof value !== 'object' || value === null || Array.isArray(value) || Object.keys(value).length !== 2) return false
  const { type, id } = value as Record<string, unknown>
  return typeof type === 'string' && /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(type)
    && isFirestoreDocumentId(id)
}
