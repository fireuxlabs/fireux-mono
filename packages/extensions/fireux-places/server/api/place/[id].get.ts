// packages/extensions/fireux-places/server/api/place/[id].get.ts
import { createError, defineEventHandler, getRouterParam } from 'h3'
import { readPlaceDetail } from '../../../entities/Place/server/read'

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const { db } = useFirestoreRead(event)
  return readPlaceDetail(db, id)
})
