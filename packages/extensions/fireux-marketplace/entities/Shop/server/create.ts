// packages/extensions/fireux-marketplace/entities/Shop/server/create.ts
import { GrpcStatus, type Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { ShopCreate } from '../shared/shop.model'
import { readShopDraft } from './input'

export async function createShop(db: Firestore, appId: string, input: ShopCreate) {
  if (!isFirestoreDocumentId(appId)) throw createError({ statusCode: 400 })
  const { draft } = readShopDraft(input)
  const reference = db.collection('marketplace-stores').doc(draft.slug)
  const management = { mode: 'app', app_id: appId }
  try {
    await reference.create({ ...draft, management, publication_state: 'draft' })
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === GrpcStatus.ALREADY_EXISTS) {
      throw createError({ statusCode: 409, statusMessage: 'Shop slug in use' })
    }
    throw error
  }
  return { id: reference.id, ...draft, publication_state: 'draft' as const }
}
