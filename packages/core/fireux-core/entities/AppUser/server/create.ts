// packages/core/fireux-core/entities/AppUser/server/create.ts
import type { H3Event } from 'h3'
import type { AppUser } from './app-user.model'
import { readAppUser, requireAppUserScope } from './read'

export async function createAppUser(event: H3Event) {
  const scope = await requireAppUserScope(event)
  const { app, membership } = scope
  return app.firestore.runTransaction(async (transaction) => {
    const existing = await readAppUser(scope, transaction)
    if (existing) return existing

    const appUser: AppUser = { myWorkspaces: [] }
    transaction.create(membership, appUser)
    return { appId: app.id, uid: membership.id, ...appUser }
  })
}
