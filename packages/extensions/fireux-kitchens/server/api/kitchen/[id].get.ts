// packages/extensions/fireux-kitchens/server/api/kitchen/[id].get.ts
import { defineEventHandler } from 'h3'
import { readKitchenDetail, requireKitchenWorkspace } from '../../../entities/Kitchen/server/read'

export default defineEventHandler(async (event) => {
  const scope = await requireKitchenWorkspace(event)
  const { kitchen } = await readKitchenDetail(scope)
  return kitchen
})
