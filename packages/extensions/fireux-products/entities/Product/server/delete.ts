// packages/extensions/fireux-products/entities/Product/server/delete.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { readProductDetail } from './read'

export async function deleteProduct(db: Firestore, transaction: Transaction, appId: string, id: string) {
  if (!await readProductDetail(db, id, appId, transaction)) throw createError({ statusCode: 404 })
  transaction.delete(db.collection('products').doc(id))
}
