// packages/extensions/fireux-marketplace/entities/Shop/server/update.ts
import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { ShopUpdate } from '../shared/shop.model'
import { readShopDraft } from './input'

export async function updateShop(db: Firestore, appId: string, id: string, input: ShopUpdate) {
  if (!isFirestoreDocumentId(appId) || !isFirestoreDocumentId(id)) throw createError({ statusCode: 400 })
  const reference = db.collection('marketplace-stores').doc(id)

  return db.runTransaction(async transaction => {
    const current = (await transaction.get(reference)).data()
    if (current?.management?.mode !== 'app' || current.management.app_id !== appId ||
      current.publication_state !== 'draft' || current.slug !== id) throw createError({ statusCode: 404 })

    const { slug, name, description, image_url, image_alt } = current
    const { draft, changes } = readShopDraft(input, { slug, name, description, image_url, image_alt })
    if (draft.slug !== id) throw createError({ statusCode: 404 })
    transaction.update(reference, changes)
    return { id, ...draft, publication_state: 'draft' as const }
  })
}
