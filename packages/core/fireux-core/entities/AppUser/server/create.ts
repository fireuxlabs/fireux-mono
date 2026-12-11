// packages/core/fireux-core/entities/AppUser/server/create.ts
import { createError, setResponseHeader, type H3Event } from 'h3'
import { requireFirebaseUser, useFirestoreServer } from '../../../server/utils/firebase'
import { isConfiguredAppId, matchActiveAppBinding } from '../../App/server/read'
import type { AppUser } from './app-user.model'
import { toAppUserResponse } from './read'

export async function createAppUser(event: H3Event) {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const config = useRuntimeConfig(event)
  const { uid } = await requireFirebaseUser(event)
  const appId = config.public.fireux?.appId
  if (!isConfiguredAppId(appId)) {
    throw createError({ statusCode: 503, statusMessage: 'App is not configured' })
  }

  const db = useFirestoreServer(event)
  const ecosystemId = config.fireux?.ecosystemId?.trim() || undefined
  const app = db.collection('apps').doc(appId)
  const membership = app.collection('users').doc(uid)

  return db.runTransaction(async (transaction) => {
    const [appSnapshot, memberSnapshot] = await transaction.getAll(app, membership)
    if (!appSnapshot || !memberSnapshot) {
      throw createError({ statusCode: 503, statusMessage: 'Could not verify App membership' })
    }
    if (!matchActiveAppBinding(appSnapshot.data(), ecosystemId)) {
      throw createError({ statusCode: 404, statusMessage: 'App is unavailable' })
    }

    const existing = memberSnapshot.data()
    if (existing) return { ...toAppUserResponse(appId, existing), uid }

    const appUser: AppUser = { myWorkspaces: [] }
    transaction.create(membership, appUser)
    return { appId, uid, ...appUser }
  })
}
