// packages/extensions/fireux-marketplace/server/api/shop/[id].get.ts
import { createError, defineEventHandler, getRouterParam } from 'h3'
import { readShopDetail, requireShopRead } from '../../../entities/Shop/server/read'

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const { db, appId } = requireShopRead(event)
  return readShopDetail(db, id, appId)
})
