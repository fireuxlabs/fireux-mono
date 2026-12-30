// packages/extensions/fireux-jobs/server/api/job/[id].get.ts
import { createError, defineEventHandler, getRouterParam } from 'h3'
import { readJobDetail } from '../../../entities/Job/server/read'
import { requireJobRead } from '../../../entities/Job/server/scope'

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const { db, scope } = requireJobRead(event)
  return readJobDetail(db, id, scope)
})
