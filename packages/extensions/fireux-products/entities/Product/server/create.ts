// packages/extensions/fireux-products/entities/Product/server/create.ts
import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { ProductCreate } from '../shared/product.model'
import { readProductDraft } from './input'

export async function createProduct(db: Firestore, appId: string, input: ProductCreate) {
  if (!isFirestoreDocumentId(appId)) throw createError({ statusCode: 400 })
  const draft = readProductDraft(input)
  const reference = await db.collection('products').add({ ...draft, source_app_id: appId })
  return { id: reference.id, ...draft }
}
