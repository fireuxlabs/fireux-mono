// packages/extensions/fireux-businesses/entities/Enquiry/server/read.ts
import type { DocumentReference, DocumentSnapshot, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { requireCustomerParent } from '../../../server/parent'
import { isWorkspaceDate } from 'fireux-workspace/date'
import { enquiryStages, type EnquiryRead } from '../shared/enquiry.model'

export const enquiryMask = ['customer_id', 'subject', 'notes', 'next_action', 'follow_up_on', 'stage']

export function toEnquiryRead(doc: DocumentSnapshot): EnquiryRead | undefined {
  const { customer_id, subject, notes, next_action, follow_up_on, stage } = doc.data() ?? {}
  if (!isFirestoreDocumentId(doc.id) || !isFirestoreDocumentId(customer_id) ||
    typeof subject !== 'string' || !subject.trim() || !enquiryStages.includes(stage) ||
    typeof notes !== 'string' || typeof next_action !== 'string' ||
    (follow_up_on !== undefined && !isWorkspaceDate(follow_up_on))) return
  return { id: doc.id, customer_id, subject, notes, next_action, stage, ...(follow_up_on && { follow_up_on }) }
}

export async function readEnquiryCollection(parent: DocumentReference, transaction: Transaction) {
  await requireCustomerParent(parent, transaction)
  const { docs } = await transaction.get(parent.collection('enquiries').select(...enquiryMask))
  return docs.map(toEnquiryRead).filter(enquiry => enquiry !== undefined)
}

export async function readEnquiryDetail(parent: DocumentReference, transaction: Transaction, id: string) {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400 })
  await requireCustomerParent(parent, transaction)
  const [snapshot] = await transaction.getAll(parent.collection('enquiries').doc(id), { fieldMask: enquiryMask })
  const enquiry = snapshot && toEnquiryRead(snapshot)
  if (!enquiry) throw createError({ statusCode: 404 })
  return enquiry
}
