// packages/extensions/fireux-suppliers/entities/Supplier/server/create.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { SupplierCreate, SupplierRead, SupplierWorkspace } from '../shared/supplier.model'

export function createSupplier(db: Firestore, transaction: Transaction, input: SupplierCreate): SupplierRead {
  const result = readEntityFields(input)
  if ('error' in result || !result.changes.name) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a valid Supplier name and description.' })
  }
  const document: SupplierWorkspace = { name: result.changes.name, description: result.changes.description ?? '' }
  const reference = db.collection('suppliers').doc()
  transaction.create(reference, document)
  return { id: reference.id, ...document }
}
