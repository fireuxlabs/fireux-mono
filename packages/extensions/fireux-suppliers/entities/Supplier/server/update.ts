// packages/extensions/fireux-suppliers/entities/Supplier/server/update.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { identityPatch } from 'fireux-workspace/server/identity'
import { supplierIdentityFields, type SupplierRead, type SupplierUpdate } from '../shared/supplier.model'
import { toSupplierWorkspaceRead } from './workspace'

export async function updateSupplier(db: Firestore, transaction: Transaction, id: string, input: SupplierUpdate): Promise<SupplierRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Supplier ID' })
  const reference = db.collection('suppliers').doc(id)
  const doc = await transaction.get(reference)
  const current = toSupplierWorkspaceRead(doc)
  if (!current) throw createError({ statusCode: 404 })
  const { changes, patch } = identityPatch(input, supplierIdentityFields, doc)
  transaction.update(reference, patch)
  return { ...current, ...changes }
}
