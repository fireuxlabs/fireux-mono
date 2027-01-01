// packages/extensions/fireux-businesses/entities/Customer/server/update.ts
import { FieldValue, type DocumentReference, type Transaction } from 'firebase-admin/firestore'
import type { CustomerRead, CustomerUpdate } from '../shared/customer.model'
import { customerFields } from './input'
import { readCustomerDetail } from './read'

export async function updateCustomer(
  parent: DocumentReference, transaction: Transaction, id: string, input: CustomerUpdate,
): Promise<CustomerRead> {
  const changes = customerFields(input)
  const saved = { ...await readCustomerDetail(parent, transaction, id), ...changes }
  const patch = { ...changes } as Record<string, string | FieldValue>
  for (const field of ['email', 'phone'] as const) {
    if (changes[field] === '') {
      patch[field] = FieldValue.delete()
      delete saved[field]
    }
  }
  transaction.update(parent.collection('customers').doc(id), patch)
  return saved
}
