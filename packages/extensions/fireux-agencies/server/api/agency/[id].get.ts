// packages/extensions/fireux-agencies/server/api/agency/[id].get.ts
import { createError, defineEventHandler, getRouterParam } from 'h3'
import { readAgencyDetail } from '../../../entities/Agency/server/read'

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const { db } = useFirestoreRead(event)
  return readAgencyDetail(db, id)
})
