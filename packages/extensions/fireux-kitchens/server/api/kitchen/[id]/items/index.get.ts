// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/index.get.ts
import { defineEventHandler } from 'h3'
import { readItemCollection } from '../../../../../entities/Item/server/read'
import { readKitchenDetail } from '../../../../../entities/Kitchen/server/read'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'kitchen', 'kitchens', 'read')
  await scope.check()
  const { reference } = await readKitchenDetail(scope.reference)
  return readItemCollection(reference)
})
