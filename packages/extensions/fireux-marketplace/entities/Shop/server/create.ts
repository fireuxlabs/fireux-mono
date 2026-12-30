// packages/extensions/fireux-marketplace/entities/Shop/server/create.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import type { ShopCreate } from '../shared/shop.model'
import { readShopDraft } from './input'

export function createShop(db: Firestore, transaction: Transaction, appId: string, input: ShopCreate) {
  const { draft } = readShopDraft(input)
  const reference = db.collection('marketplace-stores').doc(draft.slug)
  const management = { mode: 'app', app_id: appId }
  transaction.create(reference, { ...draft, management, publication_state: 'draft' })
  return { id: reference.id, ...draft, publication_state: 'draft' as const }
}
