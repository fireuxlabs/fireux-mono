// packages/extensions/fireux-kitchens/server/api/kitchen/[id].patch.ts
import { defineEventHandler, readBody } from 'h3'
import { requireKitchenWorkspace } from '../../../entities/Kitchen/server/read'
import { updateKitchen } from '../../../entities/Kitchen/server/update'

export default defineEventHandler(async (event) => {
  const scope = await requireKitchenWorkspace(event)
  return updateKitchen(scope, () => readBody(event))
})
