// packages/extensions/fireux-businesses/server/api/business/[id]/enquiries/[enquiryId].patch.ts
import { createError, defineEventHandler, getRouterParam, readBody, setResponseHeader } from 'h3'
import { customerParent } from '../../../../parent'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { updateEnquiry } from '../../../../../entities/Enquiry/server/update'
import type { EnquiryUpdate } from '../../../../../entities/Enquiry/shared/enquiry.model'

export default defineEventHandler(async event => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const enquiryId = getRouterParam(event, 'enquiryId', { decode: true })
  if (!isFirestoreDocumentId(enquiryId)) throw createError({ statusCode: 404 })
  const input = await readBody<EnquiryUpdate>(event)
  const db = useFirestoreServer(event)
  const { type, parent } = customerParent(event, db)

  return db.runTransaction(async transaction => {
    const { refs } = await readAppParticipation(event, uid, transaction)
    if (!refs.some(ref => ref.type === type && ref.id === parent.id)) throw createError({ statusCode: 404 })
    return updateEnquiry(parent, transaction, enquiryId, input)
  })
})
