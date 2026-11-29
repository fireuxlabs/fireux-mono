import { defineEventHandler } from 'h3'
import { readKitchenMenus, requireKitchenReview } from '../../../kitchen/review'

export default defineEventHandler(async (event) => {
  const { reference } = await requireKitchenReview(event)
  return readKitchenMenus(reference.collection('menus'))
})
