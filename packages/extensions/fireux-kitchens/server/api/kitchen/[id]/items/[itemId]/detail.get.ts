// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/[itemId]/detail.get.ts
import { createError, defineEventHandler } from 'h3'
import { readItemDetail } from '../../../../../kitchen/records/item/read'
import { requireKitchenReview } from '../../../../../kitchen/review'

export default defineEventHandler(async (event) => {
  const { reference, misebox } = await requireKitchenReview(event, 'items')
  const id = requireDocumentId(event, 'Invalid Item ID', 'itemId')
  const detail = await readItemDetail(reference, id, misebox)
  if (!detail) throw createError({ statusCode: 404, statusMessage: 'Item not found' })
  return detail
})
