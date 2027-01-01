// packages/extensions/fireux-businesses/entities/Enquiry/server/input.ts
import { createError } from 'h3'
import { isWorkspaceDate } from 'fireux-workspace/date'
import { enquiryStages, type EnquiryUpdate } from '../shared/enquiry.model'

export function enquiryFields(input: unknown): EnquiryUpdate {
  if (!input || typeof input !== 'object' || Array.isArray(input) || !Object.keys(input).length) {
    throw createError({ statusCode: 400 })
  }
  const fields: EnquiryUpdate = {}
  for (const [key, value] of Object.entries(input)) {
    if (key === 'customer_id' && isFirestoreDocumentId(value)) fields.customer_id = value
    else if (key === 'follow_up_on' && (value === null || isWorkspaceDate(value))) fields.follow_up_on = value
    else if (key === 'subject' && typeof value === 'string' && value.trim()) fields.subject = value.trim()
    else if (key === 'notes' && typeof value === 'string') fields.notes = value.trim()
    else if (key === 'next_action' && typeof value === 'string') fields.next_action = value.trim()
    else if (key === 'stage') {
      const stage = enquiryStages.find(option => option === value)
      if (!stage) throw createError({ statusCode: 400 })
      fields.stage = stage
    } else throw createError({ statusCode: 400, statusMessage: 'Invalid enquiry field' })
  }
  return fields
}
