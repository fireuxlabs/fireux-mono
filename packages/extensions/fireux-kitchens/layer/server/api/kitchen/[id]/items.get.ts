import { defineEventHandler } from 'h3'
import { readKitchenItems, requireKitchenReview } from '../../../kitchen/review'

export default defineEventHandler(async (event) => {
  const { reference, misebox } = await requireKitchenReview(event)
  return readKitchenItems(reference, misebox)
})
