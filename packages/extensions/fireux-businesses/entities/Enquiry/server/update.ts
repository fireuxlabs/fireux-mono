// packages/extensions/fireux-businesses/entities/Enquiry/server/update.ts
import { FieldValue, type DocumentReference, type Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { toCustomerRead } from '../../Customer/server/read'
import type { EnquiryRead, EnquiryUpdate } from '../shared/enquiry.model'
import { enquiryFields } from './input'
import { readEnquiryDetail } from './read'

export async function updateEnquiry(
  parent: DocumentReference, transaction: Transaction, id: string, input: EnquiryUpdate,
): Promise<EnquiryRead> {
  const changes = enquiryFields(input)
  const current = await readEnquiryDetail(parent, transaction, id)
  const { stage, follow_up_on, ...rest } = changes
  if (stage) {
    const allowed = current.stage === 'open' && (stage === 'accepted' || stage === 'declined') ||
      current.stage === 'accepted' && stage === 'completed'
    if (!allowed || Object.keys(changes).length !== 1) throw createError({ statusCode: 409 })
  }
  const saved = { ...current, ...rest, ...(stage && { stage }) }
  const [customer] = await transaction.getAll(parent.collection('customers').doc(saved.customer_id), { fieldMask: ['name'] })
  if (!customer || !toCustomerRead(customer)) throw createError({ statusCode: 404 })
  if (follow_up_on === null) delete saved.follow_up_on
  else if (follow_up_on) saved.follow_up_on = follow_up_on
  transaction.update(parent.collection('enquiries').doc(id), {
    ...changes, ...(follow_up_on === null && { follow_up_on: FieldValue.delete() }),
  })
  return saved
}
