// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/update.patch.ts
import { defineEventHandler, readBody } from 'h3'
import { requireKitchenTarget } from '../../../../entities/Kitchen/server/require-read'
import { updateKitchen } from '../../../../entities/Kitchen/server/update'

export default defineEventHandler(async (event) => {
  const { reference, uid } = await requireKitchenTarget(event)
  return updateKitchen(reference, uid, () => readBody(event))
})
