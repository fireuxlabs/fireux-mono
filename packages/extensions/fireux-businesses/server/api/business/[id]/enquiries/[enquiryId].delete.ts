// packages/extensions/fireux-businesses/server/api/business/[id]/enquiries/[enquiryId].delete.ts
import { createError, defineEventHandler, getRouterParam, sendNoContent, setResponseHeader } from 'h3'
import { customerParent } from '../../../../parent'
import { prepareEntityDetachment } from 'fireux-core/server/app-user/delete'
import { deleteEnquiry } from '../../../../../entities/Enquiry/server/delete'

export default defineEventHandler(async event => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const enquiryId = getRouterParam(event, 'enquiryId', { decode: true })
  if (!isFirestoreDocumentId(enquiryId)) throw createError({ statusCode: 404 })
  const db = useFirestoreServer(event)
  const { type, parent } = customerParent(event, db)

  await db.runTransaction(async transaction => {
    // Check sole participation only. The parent stays attached.
    await prepareEntityDetachment(event, uid, type, parent.id, transaction)
    await deleteEnquiry(parent, transaction, enquiryId)
  })
  return sendNoContent(event)
})
