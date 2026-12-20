// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/index.get.ts
import { defineEventHandler } from 'h3'
import { readKitchenDetail, requireKitchenWorkspace } from '../../../../../entities/Kitchen/server/read'
import { readMenuCollection } from '../../../../../entities/Menu/server/read'

export default defineEventHandler(async (event) => {
  const scope = await requireKitchenWorkspace(event)
  const { reference } = await readKitchenDetail(scope)
  return readMenuCollection(reference)
})
