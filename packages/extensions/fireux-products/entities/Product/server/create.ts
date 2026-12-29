// packages/extensions/fireux-products/entities/Product/server/create.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { readProductInput } from './input'

export function createProduct(db: Firestore, transaction: Transaction, appId: string, input: unknown) {
  const { name, description = '', kind } = readProductInput(input)
  if (!name || !kind) throw createError({ statusCode: 400 })
  const ref = db.collection('products').doc()
  const product = { name, description, kind }
  transaction.create(ref, { ...product, source_app_id: appId, status: 'published' })
  return { id: ref.id, ...product }
}
