// packages/extensions/fireux-products/entities/Product/server/update.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { readProductDetail } from './read'
import { readProductInput } from './input'

export async function updateProduct(db: Firestore, transaction: Transaction, appId: string, id: string, input: unknown) {
  const product = await readProductDetail(db, appId, id, transaction)
  if (!product) throw createError({ statusCode: 404 })
  const changes = readProductInput(input)
  transaction.update(db.collection('products').doc(id), changes)
  return { ...product, ...changes }
}
