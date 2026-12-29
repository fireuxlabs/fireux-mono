// projects/misebox/interlaken-essen/server/marketplace-account.ts
import { createError, type H3Event } from 'h3'
import type { Transaction } from 'firebase-admin/firestore'
import { requireActiveApp } from 'fireux-core/server/app'
import { readAppUser } from 'fireux-core/server/app-user'
import { INTERLAKEN_ESSEN_APP_ID } from '../app/content/marketplace-profile'

export async function marketplaceAccount(event: H3Event) {
  const appId = useRuntimeConfig(event).public.fireux?.appId
  if (appId !== INTERLAKEN_ESSEN_APP_ID) {
    throw createError({ statusCode: 500, statusMessage: 'The Interlaken Essen runtime identity is not configured.' })
  }
  const { uid, signInProvider } = await requireFirebaseUser(event)
  if (!signInProvider || signInProvider === 'anonymous') {
    throw createError({ statusCode: 401, statusMessage: 'Sign in before continuing.' })
  }

  async function requireMembership(transaction: Transaction, statusCode = 403) {
    const app = await requireActiveApp(event, transaction)
    const member = await readAppUser(app, uid, transaction)
    const role = member?.get('role')
    if (role !== 'user' && role !== 'admin') {
      throw createError({ statusCode, statusMessage: 'A valid Interlaken Essen membership is required.' })
    }
  }

  return { db: useFirestoreServer(event), uid, appId, requireMembership }
}
