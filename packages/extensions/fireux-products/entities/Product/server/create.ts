// packages/extensions/fireux-products/entities/Product/server/create.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError, type H3Event } from 'h3'
import { readAppParticipation } from 'fireux-core/server/app-user'
import type { ProductCreate } from '../shared/product.model'
import { readProductDraft } from './input'

export async function requireProductManager(event: H3Event, uid: string, transaction: Transaction) {
  const { app, member } = await readAppParticipation(event, uid, transaction)
  if (!member || (member.get('role') !== 'admin' && member.get('canManageProducts') !== true)) {
    throw createError({ statusCode: 403, statusMessage: 'Product management access is required.' })
  }
  return app.id
}

export function createProduct(db: Firestore, transaction: Transaction, appId: string, input: ProductCreate) {
  if (!isFirestoreDocumentId(appId)) throw createError({ statusCode: 400 })
  const draft = readProductDraft(input)
  const reference = db.collection('products').doc()
  transaction.create(reference, { ...draft, source_app_id: appId })
  return { id: reference.id, ...draft }
}
