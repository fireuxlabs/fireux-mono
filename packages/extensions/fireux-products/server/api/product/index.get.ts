// packages/extensions/fireux-products/server/api/product/index.get.ts
import { defineEventHandler } from 'h3'
import { readProductCollection, requireProductRead } from '../../../entities/Product/server/read'

export default defineEventHandler((event) => {
  const { db, appId } = requireProductRead(event)
  return readProductCollection(db, appId)
})
