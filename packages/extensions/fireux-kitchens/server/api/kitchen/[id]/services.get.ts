import { defineEventHandler } from 'h3'
import { readKitchenServices, requireKitchenReview } from '../../../kitchen/review'

export default defineEventHandler(async (event) => {
  const { reference, misebox } = await requireKitchenReview(event, 'services')
  return readKitchenServices(reference, misebox)
})
