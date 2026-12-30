// packages/extensions/fireux-projects/server/api/project/[id].get.ts
import { createError, defineEventHandler, getRouterParam } from 'h3'
import { readProjectDetail } from '../../../entities/Project/server/read'

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const { db } = useFirestoreRead(event)
  return readProjectDetail(db, id)
})
