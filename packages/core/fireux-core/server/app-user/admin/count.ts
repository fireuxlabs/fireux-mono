import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'

export async function readAppMembershipCount(
  db: Firestore,
  appId: string,
  ecosystemId: string,
  uid: string,
) {
  const app = db.collection('apps').doc(appId)
  const members = app.collection('users')

  return db.runTransaction(async (transaction) => {
    const [appSnapshot, membership] = await transaction.getAll(app, members.doc(uid))
    const appData = appSnapshot?.data()
    if (appData?.status !== 'active' || appData.ecosystem_id !== ecosystemId) {
      throw createError({ statusCode: 404, statusMessage: 'App is unavailable' })
    }

    const role = membership?.get('role')
    if (role !== 'admin' && role !== 'dev') {
      throw createError({ statusCode: 403, statusMessage: 'App administrator role required' })
    }

    const snapshot = await transaction.get(members.count())
    return { appId, membershipCount: snapshot.data().count }
  }, { readOnly: true })
}
