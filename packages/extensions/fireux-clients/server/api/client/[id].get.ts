// packages/extensions/fireux-clients/server/api/client/[id].get.ts
import { createError, defineEventHandler, getRouterParam } from 'h3'
import { readClientDetail } from '../../../entities/Client/server/read'

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const { db } = useFirestoreRead(event)
  return readClientDetail(db, id)
})
