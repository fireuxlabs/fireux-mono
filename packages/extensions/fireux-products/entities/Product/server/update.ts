// packages/extensions/fireux-products/entities/Product/server/update.ts
import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { ProductUpdate } from '../shared/product.model'
import { readProductDraft, readProductInput } from './input'

export async function updateProduct(db: Firestore, appId: string, id: string, input: ProductUpdate) {
  if (!isFirestoreDocumentId(appId) || !isFirestoreDocumentId(id)) throw createError({ statusCode: 400 })
  const changes = readProductInput(input)
  const reference = db.collection('products').doc(id)

  return db.runTransaction(async transaction => {
    const product = (await transaction.get(reference)).data()
    if (product?.source_app_id !== appId || product.status !== 'draft') throw createError({ statusCode: 404 })

    const { name, description = '', kind } = product
    const draft = readProductDraft({ name, description, kind, ...changes })
    transaction.update(reference, changes)
    return { id, ...draft }
  })
}
