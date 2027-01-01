// packages/extensions/fireux-businesses/entities/Customer/server/read.ts
import type { DocumentReference, DocumentSnapshot, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { requireCustomerParent } from '../../../server/parent'
import type { CustomerRead } from '../shared/customer.model'

export const customerMask = ['name', 'email', 'phone']

export async function parentCustomers(parent: DocumentReference, transaction: Transaction) {
  await requireCustomerParent(parent, transaction)
  return parent.collection('customers')
}

export function toCustomerRead(doc: DocumentSnapshot): CustomerRead | undefined {
  const { name, email, phone } = doc.data() ?? {}
  if (!isFirestoreDocumentId(doc.id) || typeof name !== 'string' || !name.trim()) return
  return { id: doc.id, name, ...(typeof email === 'string' && { email }), ...(typeof phone === 'string' && { phone }) }
}

export async function readCustomerCollection(parent: DocumentReference, transaction: Transaction) {
  const customers = await parentCustomers(parent, transaction)
  const { docs } = await transaction.get(customers.select(...customerMask))
  return docs.map(toCustomerRead).filter(customer => customer !== undefined)
}

export async function readCustomerDetail(parent: DocumentReference, transaction: Transaction, id: string) {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400 })
  const customers = await parentCustomers(parent, transaction)
  const [snapshot] = await transaction.getAll(customers.doc(id), { fieldMask: customerMask })
  const customer = snapshot && toCustomerRead(snapshot)
  if (!customer) throw createError({ statusCode: 404 })
  return customer
}
