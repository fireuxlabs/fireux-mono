// packages/core/fireux-core/entities/AppUser/server/read.ts
import { createError, setResponseHeader, type H3Event } from 'h3'
import { isFirestoreDocumentId } from '../../../server/utils/firestore-document-id'
import { requireFirebaseUser, useFirestoreServer } from '../../../server/utils/firebase'
import { isConfiguredAppId, matchActiveAppBinding } from '../../App/server/read'
import type { AppUser, WorkspaceReference } from './app-user.model'

export async function acquireAppUser(event: H3Event) {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const { public: publicConfig, fireux } = useRuntimeConfig(event)
  const appId = publicConfig.fireux?.appId
  if (!isConfiguredAppId(appId)) {
    throw createError({ statusCode: 503, statusMessage: 'App is not configured' })
  }

  const db = useFirestoreServer(event)
  const app = db.collection('apps').doc(appId)
  const membership = app.collection('users').doc(uid)
  const [appSnapshot, memberSnapshot] = await db.getAll(app, membership)
  if (!matchActiveAppBinding(appSnapshot?.data(), fireux?.ecosystemId?.trim() || undefined)) {
    throw createError({ statusCode: 404, statusMessage: 'App is unavailable' })
  }

  const data = memberSnapshot?.data()
  if (!data) {
    throw createError({
      statusCode: 404,
      statusMessage: 'App membership not found',
      data: { code: 'APP_MEMBERSHIP_NOT_FOUND' },
    })
  }
  return { ...toAppUserResponse(appId, data), uid }
}

export function toAppUserResponse(appId: string, data: Record<string, unknown>): AppUser & { appId: string } {
  const { myWorkspaces } = data
  if (!Array.isArray(myWorkspaces) || !myWorkspaces.every(isWorkspaceReference)) {
    throw createError({ statusCode: 409, statusMessage: 'Invalid stored AppUser Workspace references' })
  }

  return { appId, myWorkspaces: myWorkspaces.map(({ type, id }) => ({ type, id })) }
}

function isWorkspaceReference(value: unknown): value is WorkspaceReference {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  const { type, id } = value as Record<string, unknown>
  return typeof type === 'string' && /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(type)
    && isFirestoreDocumentId(id)
}
