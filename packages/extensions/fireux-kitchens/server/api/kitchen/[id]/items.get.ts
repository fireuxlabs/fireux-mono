// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items.get.ts
import { defineEventHandler } from 'h3'
import { readItemCollection } from '../../../../entities/Kitchen/records/Item/server/read'
import { requireKitchenReview } from '../../../../entities/Kitchen/server/review'

export default defineEventHandler(async (event) => {
  const { reference, kitchen } = await requireKitchenReview(event)
  return { ...await readItemCollection(reference), kitchenName: kitchen.name }
})
