// packages/extensions/fireux-kitchens/server/api/kitchen/[id].get.ts
import { defineEventHandler } from 'h3'
import { readKitchenDetail } from '../../../entities/Kitchen/server/read'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'kitchen', 'kitchens', 'read')
  await scope.check()
  const { kitchen } = await readKitchenDetail(scope.reference)
  return kitchen
})
