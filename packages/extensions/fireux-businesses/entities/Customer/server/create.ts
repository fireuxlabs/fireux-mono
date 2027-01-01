// packages/extensions/fireux-businesses/entities/Customer/server/create.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { CustomerCreate, CustomerRead } from '../shared/customer.model'
import { customerFields } from './input'
import { parentCustomers } from './read'

export async function createCustomer(parent: DocumentReference, transaction: Transaction, input: CustomerCreate): Promise<CustomerRead> {
  const { name, email, phone } = customerFields(input)
  if (!name) throw createError({ statusCode: 400 })
  const fields = { name, ...(email && { email }), ...(phone && { phone }) }
  const customers = await parentCustomers(parent, transaction)
  const reference = customers.doc()
  transaction.create(reference, fields)
  return { id: reference.id, ...fields }
}
