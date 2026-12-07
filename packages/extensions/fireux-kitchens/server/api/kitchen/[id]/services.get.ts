import { defineEventHandler } from 'h3'
import { readKitchenServices, requireKitchenReview } from '../../../kitchen/review'

export default defineEventHandler(async (event) => {
  const reference = await requireKitchenReview(event)
  return readKitchenServices(reference)
})
