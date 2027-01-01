// packages/extensions/fireux-agencies/server/api/agency/index.post.ts
import { createError, defineEventHandler, getQuery, readBody, sendNoContent, setResponseHeader, setResponseStatus } from 'h3'
import { prepareEntityAttachment } from 'fireux-core/server/app-user/create'
import { createAgency } from '../../../entities/Agency/server/create'
import type { AgencyCreate } from '../../../entities/Agency/shared/agency.model'

export default defineEventHandler(async event => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const { intent } = getQuery(event)
  if (intent !== undefined) throw createError({ statusCode: 400 })
  const input = await readBody<AgencyCreate>(event)
  const db = useFirestoreServer(event)
  const saved = await db.runTransaction(async transaction => {
    const { initial: attach } = await prepareEntityAttachment(event, uid, 'agency', transaction)
    if (!attach) return
    const agency = createAgency(db, transaction, input)
    attach(agency.id)
    return agency
  })
  if (!saved) return sendNoContent(event)
  setResponseStatus(event, 201)
  return saved
})
