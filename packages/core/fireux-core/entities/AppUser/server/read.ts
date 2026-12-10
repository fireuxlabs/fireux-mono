// packages/core/fireux-core/entities/AppUser/server/read.ts
import { createError, getHeader, setResponseHeader, type H3Event } from 'h3'
import { isFirestoreDocumentId } from '../../../server/utils/firestore-document-id'
import { requireFirebaseUser, useFirestoreServer } from '../../../server/utils/firebase'
import { isConfiguredAppId, matchActiveAppBinding } from '../../App/server/read'
import { APP_USER_ROLES, APP_USER_SUBSCRIPTIONS, type AppUser, type WorkspaceReference } from './app-user.model'

export async function acquireAppUser(event: H3Event) {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const page = getHeader(event, 'x-fireux-identity-page')
  let stage = 'verify identity'
  event.node.res.once('finish', () => {
    const status = event.node.res.statusCode
    if (status >= 500) {
      console.error('[AppUser Detail]', {
        stage,
        status,
        page: page && /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(page) ? page : undefined,
      })
    }
  })
  const { uid, signInProvider } = await requireFirebaseUser(event)
  stage = 'resolve App configuration'
  const { public: publicConfig, fireux } = useRuntimeConfig(event)
  const appId = publicConfig.fireux?.appId
  if (!isConfiguredAppId(appId)) {
    throw createError({ statusCode: 503, statusMessage: 'App is not configured' })
  }

  stage = 'acquire Firestore'
  const db = useFirestoreServer(event)
  stage = 'read and validate App membership'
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
      data: {
        code: 'APP_MEMBERSHIP_NOT_FOUND',
        creationAvailable: signInProvider !== 'anonymous',
      },
    })
  }
  return { ...toAppUserResponse(appId, data), uid }
}

export function toAppUserResponse(appId: string, data: Record<string, unknown>): AppUser & { appId: string } {
  const role = APP_USER_ROLES.find(value => value === data.role)
  const subscription = APP_USER_SUBSCRIPTIONS.find(value => value === data.subscription)
  if (!role || !subscription) {
    throw createError({ statusCode: 409, statusMessage: 'Invalid stored App membership' })
  }

  const { myWorkspaces, primaryWorkspace } = data
  if (!Array.isArray(myWorkspaces) || !myWorkspaces.every(isWorkspaceReference)) {
    throw createError({ statusCode: 409, statusMessage: 'Invalid stored AppUser Workspace references' })
  }

  const workspaces = myWorkspaces.map(({ type, id }) => ({ type, id }))
  const membership = { appId, role, subscription, myWorkspaces: workspaces }
  if (primaryWorkspace === undefined) return membership

  const primary = isWorkspaceReference(primaryWorkspace)
    ? workspaces.find(({ type, id }) => type === primaryWorkspace.type && id === primaryWorkspace.id)
    : undefined
  if (!primary) {
    throw createError({ statusCode: 409, statusMessage: 'Invalid stored AppUser primary Workspace' })
  }

  return { ...membership, primaryWorkspace: primary }
}

function isWorkspaceReference(value: unknown): value is WorkspaceReference {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  const { type, id } = value as Record<string, unknown>
  return typeof type === 'string' && /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(type)
    && isFirestoreDocumentId(id)
}
