// projects/fireux/fireux-app/task-links/server.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import type { Task } from 'fireux-tasks/model'
import { toCustomerRead } from 'fireux-businesses/entities/Customer/server/read'
import { toEnquiryRead } from 'fireux-businesses/entities/Enquiry/server/read'
import { createError } from 'h3'

export async function checkTaskLink(parent: DocumentReference, transaction: Transaction, task: Task) {
  if (!task.customer_id && !task.enquiry_id) return
  if (parent.parent.path !== 'projects' || (task.customer_id && task.enquiry_id)) throw createError({ statusCode: 400 })
  if (task.customer_id && !toCustomerRead(await transaction.get(parent.collection('customers').doc(task.customer_id)))) {
    throw createError({ statusCode: 404 })
  }
  if (task.enquiry_id && !toEnquiryRead(await transaction.get(parent.collection('enquiries').doc(task.enquiry_id)))) {
    throw createError({ statusCode: 404 })
  }
}
