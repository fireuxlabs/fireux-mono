// packages/extensions/fireux-marketplace/server/api/shop/index.get.ts
import { defineEventHandler } from 'h3'
import { readShopCollection, requireShopRead } from '../../../entities/Shop/server/read'

export default defineEventHandler((event) => {
  const { db, appId } = requireShopRead(event)
  return readShopCollection(db, appId)
})
