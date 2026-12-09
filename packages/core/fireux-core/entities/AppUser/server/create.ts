// packages/core/fireux-core/entities/AppUser/server/create.ts
import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { appUserDefaults } from '#app-user-fields'
import { matchActiveAppBinding } from '../../App/server/read'
import type { AppUser } from './app-user.model'
import { toAppUserResponse } from './read'

export async function joinApp(db: Firestore, appId: string, ecosystemId: string | undefined, uid: string) {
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
      ...appUserDefaults,
      role: 'user',
      subscription: 'free',
    } satisfies AppUser
    transaction.create(membership, ordinaryMembership)
    return toAppUserResponse(appId, ordinaryMembership)
  })
}
