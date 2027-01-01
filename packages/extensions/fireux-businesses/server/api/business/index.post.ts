// packages/extensions/fireux-businesses/server/api/business/index.post.ts
import { createError, defineEventHandler, getQuery, readBody, sendNoContent, setResponseHeader, setResponseStatus } from 'h3'
import { prepareEntityAttachment } from 'fireux-core/server/app-user/create'
import { createBusiness } from '../../../entities/Business/server/create'
import type { BusinessCreate } from '../../../entities/Business/shared/business.model'

export default defineEventHandler(async event => {
  requireFirebaseEmulators(event)
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const { intent } = getQuery(event)
  if (intent !== undefined) throw createError({ statusCode: 400 })
  const input = await readBody<BusinessCreate>(event)
  const db = useFirestoreServer(event)
  const saved = await db.runTransaction(async transaction => {
    const { initial: attach } = await prepareEntityAttachment(event, uid, 'business', transaction)
    if (!attach) return
    const business = createBusiness(db, transaction, input)
    attach(business.id)
    return business
  })
  if (!saved) return sendNoContent(event)
  setResponseStatus(event, 201)
  return saved
})
