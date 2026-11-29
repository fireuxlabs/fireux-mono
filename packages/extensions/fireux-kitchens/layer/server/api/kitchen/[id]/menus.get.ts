import { defineEventHandler } from 'h3'
import { readKitchenMenus, requireKitchenReview } from '../../../kitchen/review'

export default defineEventHandler(async event =>
  readKitchenMenus((await requireKitchenReview(event)).collection('menus')),
)
