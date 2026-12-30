// packages/extensions/fireux-kitchens/server/api/kitchen/[id].get.ts
import { createError, defineEventHandler, getRouterParam } from 'h3'
import { readKitchenDetail } from '../../../entities/Kitchen/server/read'

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const { db } = useFirestoreRead(event)
  return readKitchenDetail(db, id)
})
