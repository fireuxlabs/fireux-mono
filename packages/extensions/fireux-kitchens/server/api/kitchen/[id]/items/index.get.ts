// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/index.get.ts
import { defineEventHandler } from 'h3'
import { readItemCollection } from '../../../../../entities/Kitchen/records/Item/server/read'
import { readKitchenDetail, requireKitchenWorkspace } from '../../../../../entities/Kitchen/server/read'

export default defineEventHandler(async (event) => {
  const scope = await requireKitchenWorkspace(event)
  const { reference } = await readKitchenDetail(scope)
  return readItemCollection(reference)
})
