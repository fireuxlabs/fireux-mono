// packages/extensions/fireux-businesses/entities/Enquiry/server/create.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { readCustomerDetail } from '../../Customer/server/read'
import type { Enquiry, EnquiryCreate, EnquiryRead } from '../shared/enquiry.model'
import { enquiryFields } from './input'

export async function createEnquiry(parent: DocumentReference, transaction: Transaction, input: EnquiryCreate): Promise<EnquiryRead> {
  const { subject, customer_id, notes = '', next_action = '', follow_up_on, stage } = enquiryFields(input)
  if (!subject || !customer_id || stage !== undefined || follow_up_on === null) throw createError({ statusCode: 400 })
  await readCustomerDetail(parent, transaction, customer_id)
  const fields: Enquiry = { subject, customer_id, notes, next_action, stage: 'open', ...(follow_up_on && { follow_up_on }) }
  const reference = parent.collection('enquiries').doc()
  transaction.create(reference, fields)
  return { id: reference.id, ...fields }
}
