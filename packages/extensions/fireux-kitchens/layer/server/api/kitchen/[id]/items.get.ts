import { defineEventHandler } from 'h3'
import { readKitchenItems, requireKitchenReview } from '../../../kitchen/review'

export default defineEventHandler(async event =>
  readKitchenItems((await requireKitchenReview(event)).collection('items')),
)
