// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/[itemId]/detail.get.ts
import { getRouterParam, createError, defineEventHandler } from 'h3'
import { readItemDetail } from '../../../../../kitchen/records/item/read'
import { requireKitchenReview } from '../../../../../kitchen/review'

export default defineEventHandler(async (event) => {
  const reference = await requireKitchenReview(event)
  const id = getRouterParam(event, 'itemId', { decode: true })
  if (!id || id !== id.trim() || !isFirestoreDocumentId(id)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Item ID' })
  }
  const detail = await readItemDetail(reference, id)
  if (!detail) throw createError({ statusCode: 404, statusMessage: 'Item not found' })
  return detail
})
