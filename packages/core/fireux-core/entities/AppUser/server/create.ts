// packages/core/fireux-core/entities/AppUser/server/create.ts
import type { H3Event } from 'h3'
import { requireFirebaseUser, useFirestoreServer } from '../../../server/utils/firebase'
import { requireActiveApp } from '../../App/server/read'
import type { AppUser } from '../shared/app-user.model'
import { readAppUser } from './read'

export async function createAppUser(
  event: H3Event,
): Promise<AppUser> {
  const { uid } = await requireFirebaseUser(event)
  const db = useFirestoreServer(event)

  return db.runTransaction(async (transaction) => {
    const app = await requireActiveApp(event, transaction)
    const existing = await readAppUser(app, uid, transaction)
    if (!existing) transaction.create(app.collection('users').doc(uid), {})

    return { appId: app.id, uid }
  })
}
