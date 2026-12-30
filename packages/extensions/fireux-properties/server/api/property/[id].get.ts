// packages/extensions/fireux-properties/server/api/property/[id].get.ts
import { createError, defineEventHandler, getRouterParam } from 'h3'
import { readPropertyDetail } from '../../../entities/Property/server/read'

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const { db } = useFirestoreRead(event)
  return readPropertyDetail(db, id)
})
