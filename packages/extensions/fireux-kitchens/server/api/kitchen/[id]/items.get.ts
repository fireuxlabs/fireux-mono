// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items.get.ts
import { defineEventHandler } from 'h3'
import { readItemCollection } from '../../../kitchen/records/item/read'
import { requireKitchenReview } from '../../../kitchen/review'

export default defineEventHandler(async (event) => {
  const { reference, misebox } = await requireKitchenReview(event, 'items')
  return readItemCollection(reference, misebox)
})
