// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/index.get.ts
import { defineEventHandler } from 'h3'
import { readKitchenDetail } from '../../../../../entities/Kitchen/server/read'
import { readMenuCollection } from '../../../../../entities/Menu/server/read'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'kitchen', 'kitchens', 'read')
  await scope.check()
  const { reference } = await readKitchenDetail(scope.reference)
  return readMenuCollection(reference)
})
