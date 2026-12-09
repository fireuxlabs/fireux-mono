// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus.get.ts
import { defineEventHandler } from 'h3'
import { requireKitchenReview } from '../../../../entities/Kitchen/server/review'
import { readKitchenMenus } from '../../../../entities/Menu/server/read'

export default defineEventHandler(async (event) => {
  const { reference, kitchen, manager } = await requireKitchenReview(event)
  return { ...await readKitchenMenus(reference.collection('menus')), kitchenName: kitchen.name, detailAvailable: manager }
})
