import { FieldValue, type Firestore, type WithFieldValue } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { AppUserDocument } from '../models/app-user.model'
import { projectAppUser } from './read-detail'

export async function joinApp(db: Firestore, appId: string, ecosystemId: string, uid: string) {
  const app = db.collection('apps').doc(appId)
  const user = db.collection('users').doc(uid)
  const membership = app.collection('users').doc(uid)

  return db.runTransaction(async (transaction) => {
    const [appSnapshot, userSnapshot, memberSnapshot] = await transaction.getAll(app, user, membership)
    if (!appSnapshot || !userSnapshot || !memberSnapshot) {
      throw createError({ statusCode: 503, statusMessage: 'Could not verify App join eligibility' })
    }
    const appData = appSnapshot.data()
    if (appData?.status !== 'active' || appData.ecosystem_id !== ecosystemId) {
      throw createError({ statusCode: 404, statusMessage: 'App is unavailable for joining' })
    }

    const existing = memberSnapshot.data()
    if (existing) return projectAppUser(appId, existing)

    if (!userSnapshot.exists) {
      throw createError({ statusCode: 403, statusMessage: 'A FireUX User profile is required to join' })
    }

    const ordinaryMembership = { role: 'user', subscription: 'free' } satisfies Pick<AppUserDocument, 'role' | 'subscription'>
    const stamp = { at: FieldValue.serverTimestamp(), by: uid }
    transaction.create(membership, {
      ...ordinaryMembership,
      created: stamp,
      updated: stamp,
    } satisfies WithFieldValue<AppUserDocument>)
    return { appId, ...ordinaryMembership }
  })
}
