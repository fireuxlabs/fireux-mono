import { defineEventHandler } from 'h3'
import { requireKitchenReview } from '../../../kitchen/review'
import { readKitchenMenus } from '../../../menu/read'

export default defineEventHandler(async (event) => {
  const { reference } = await requireKitchenReview(event, 'menus')
  return readKitchenMenus(reference.collection('menus'))
})
