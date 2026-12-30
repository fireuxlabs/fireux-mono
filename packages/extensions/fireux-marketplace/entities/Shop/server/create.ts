// packages/extensions/fireux-marketplace/entities/Shop/server/create.ts
import { GrpcStatus, type Firestore, type Transaction } from 'firebase-admin/firestore'
import { createError, type H3Event } from 'h3'
import { readAppParticipation } from 'fireux-core/server/app-user'
import type { ShopCreate } from '../shared/shop.model'
import { readShopDraft } from './input'

export async function requireShopAdmin(event: H3Event, uid: string, transaction: Transaction) {
  const { marketplace } = useRuntimeConfig(event).public.fireux as {
    marketplace?: { enabled?: boolean, currencyCode?: string }
  }
  if (marketplace?.enabled === false || (marketplace?.currencyCode && marketplace.currencyCode !== 'CHF')) {
    throw createError({ statusCode: 404 })
  }
  const { app, member } = await readAppParticipation(event, uid, transaction)
  const role = member?.get('role')
  if (role !== 'admin' && role !== 'dev') {
    throw createError({ statusCode: 403, statusMessage: 'Current App administrator access is required.' })
  }
  return app.id
}

export async function createShop(event: H3Event, db: Firestore, uid: string, input: ShopCreate) {
  try {
    return await db.runTransaction(async transaction => {
      const appId = await requireShopAdmin(event, uid, transaction)
      const { draft } = readShopDraft(input)
      const reference = db.collection('marketplace-stores').doc(draft.slug)
      const management = { mode: 'app', app_id: appId }
      transaction.create(reference, { ...draft, management, publication_state: 'draft' })
      return { id: reference.id, ...draft, publication_state: 'draft' as const }
    })
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === GrpcStatus.ALREADY_EXISTS) {
      throw createError({ statusCode: 409, statusMessage: 'Shop slug in use' })
    }
    throw error
  }
}
