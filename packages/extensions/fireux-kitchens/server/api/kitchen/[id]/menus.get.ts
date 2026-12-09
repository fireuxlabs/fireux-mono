import { defineEventHandler } from 'h3'
import { requireKitchenReview } from '../../../../entities/Kitchen/server/review'
import { readKitchenMenus } from '../../../../entities/Menu/server/read'

export default defineEventHandler(async (event) => {
  const { reference } = await requireKitchenReview(event)
  return readKitchenMenus(reference.collection('menus'))
})
