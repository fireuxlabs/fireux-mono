// packages/extensions/fireux-products/server/api/product/[id].get.ts
import { createError, defineEventHandler, getRouterParam } from 'h3'
import { readProductDetail, requireProductRead } from '../../../entities/Product/server/read'

export default defineEventHandler(async (event) => {
  let id: string
  try {
    id = decodeURIComponent(getRouterParam(event, 'id') ?? '')
  } catch {
    throw createError({ statusCode: 400, statusMessage: 'Invalid product ID' })
  }
  if (!isFirestoreDocumentId(id)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid product ID' })
  }

  const { db, appId } = requireProductRead(event)
  const product = await readProductDetail(db, appId, id)
  if (!product) {
    throw createError({ statusCode: 404, statusMessage: 'Product not found' })
  }
  return product
})
