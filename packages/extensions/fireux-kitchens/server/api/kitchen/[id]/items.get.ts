// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items.get.ts
import { defineEventHandler } from 'h3'
import { readItemCollection } from '../../../item/read'
import { isItemEditingAvailable } from '../../../item/write'
import { requireKitchenReview } from '../../../kitchen/review'

export default defineEventHandler(async (event) => {
  const { reference, misebox } = await requireKitchenReview(event)
  const items = await readItemCollection(reference, misebox)
  return { ...items, editingAvailable: isItemEditingAvailable(event) }
})
