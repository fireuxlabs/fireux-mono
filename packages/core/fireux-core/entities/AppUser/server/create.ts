// packages/core/fireux-core/entities/AppUser/server/create.ts
import { createError, setResponseHeader, type H3Event } from 'h3'
import { requireFirebaseUser, useFirestoreServer } from '../../../server/utils/firebase'
import { isConfiguredAppId, matchActiveAppBinding } from '../../App/server/read'
import type { AppUser } from './app-user.model'
import { toAppUserResponse } from './read'

export async function createAppUser(event: H3Event) {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const config = useRuntimeConfig(event)
  const { uid, signInProvider } = await requireFirebaseUser(event)
  if (signInProvider === 'anonymous') {
    throw createError({ statusCode: 403, statusMessage: 'Sign in with a FireUX account' })
  }
  const appId = config.public.fireux?.appId
  if (!isConfiguredAppId(appId)) {
    throw createError({ statusCode: 503, statusMessage: 'App is not configured' })
  }

  const db = useFirestoreServer(event)
  const ecosystemId = config.fireux?.ecosystemId?.trim() || undefined
  const app = db.collection('apps').doc(appId)
  const user = db.collection('users').doc(uid)
  const membership = app.collection('users').doc(uid)

  return db.runTransaction(async (transaction) => {
    const [appSnapshot, userSnapshot, memberSnapshot] = await transaction.getAll(app, user, membership)
    if (!appSnapshot || !userSnapshot || !memberSnapshot) {
      throw createError({ statusCode: 503, statusMessage: 'Could not verify App join eligibility' })
    }
    if (!matchActiveAppBinding(appSnapshot.data(), ecosystemId)) {
      throw createError({ statusCode: 404, statusMessage: 'App is unavailable for joining' })
    }

    const existing = memberSnapshot.data()
    if (existing) return toAppUserResponse(appId, existing)

    if (!userSnapshot.exists) {
      throw createError({ statusCode: 403, statusMessage: 'A FireUX User profile is required to join' })
    }

    const ordinaryMembership = {
      role: 'user',
      subscription: 'free',
      myWorkspaces: [],
    } satisfies AppUser
    const response = toAppUserResponse(appId, ordinaryMembership)
    transaction.create(membership, ordinaryMembership)
    return response
  })
}
