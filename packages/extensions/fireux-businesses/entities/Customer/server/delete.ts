// packages/extensions/fireux-businesses/entities/Customer/server/delete.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { parentCustomers, customerMask, toCustomerRead } from './read'

export async function deleteCustomer(parent: DocumentReference, transaction: Transaction, id: string) {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400 })
  const customers = await parentCustomers(parent, transaction)
  const reference = customers.doc(id)
  const snapshot = await transaction.get(reference)
  if (!toCustomerRead(snapshot)) throw createError({ statusCode: 404 })
  if (Object.keys(snapshot.data() ?? {}).some(key => !customerMask.includes(key)) ||
    (await reference.listCollections()).length) throw createError({ statusCode: 409 })
  const linked = await transaction.get(parent.collection('enquiries').where('customer_id', '==', id).select().limit(1))
  if (!linked.empty) throw createError({ statusCode: 409 })
  if (parent.parent.path === 'projects') {
    const tasks = await transaction.get(parent.collection('tasks').where('customer_id', '==', id).select().limit(1))
    if (!tasks.empty) throw createError({ statusCode: 409 })
  }
  transaction.delete(reference, { lastUpdateTime: snapshot.updateTime })
}
