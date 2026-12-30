// packages/extensions/fireux-businesses/server/api/business/[id].get.ts
import { createError, defineEventHandler, getRouterParam } from 'h3'
import { readBusinessDetail } from '../../../entities/Business/server/read'

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const { db } = useFirestoreRead(event)
  return readBusinessDetail(db, id)
})
