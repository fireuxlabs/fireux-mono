// packages/extensions/fireux-businesses/entities/Enquiry/server/delete.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { requireCustomerParent } from '../../../server/parent'
import { enquiryMask, toEnquiryRead } from './read'

export async function deleteEnquiry(parent: DocumentReference, transaction: Transaction, id: string) {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400 })
  await requireCustomerParent(parent, transaction)
  const reference = parent.collection('enquiries').doc(id)
  const snapshot = await transaction.get(reference)
  const enquiry = toEnquiryRead(snapshot)
  if (!enquiry) throw createError({ statusCode: 404 })
  if (enquiry.stage === 'accepted' || enquiry.stage === 'completed' ||
    Object.keys(snapshot.data() ?? {}).some(key => !enquiryMask.includes(key)) ||
    (await reference.listCollections()).length) throw createError({ statusCode: 409 })
  if (parent.parent.path === 'projects') {
    const tasks = await transaction.get(parent.collection('tasks').where('enquiry_id', '==', id).select().limit(1))
    if (!tasks.empty) throw createError({ statusCode: 409 })
  }
  transaction.delete(reference, { lastUpdateTime: snapshot.updateTime })
}
