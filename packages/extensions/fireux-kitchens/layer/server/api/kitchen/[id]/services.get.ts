import { defineEventHandler } from 'h3'
import { readKitchenServices, requireKitchenReview } from '../../../kitchen/review'

export default defineEventHandler(async event =>
  readKitchenServices((await requireKitchenReview(event)).collection('offerings')),
)
