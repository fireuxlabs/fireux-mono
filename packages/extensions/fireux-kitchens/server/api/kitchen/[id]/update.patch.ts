// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/update.patch.ts
import { defineEventHandler, readBody } from 'h3'
import { requireKitchenRead } from '../../../../entities/Kitchen/server/require-read'
import { updateKitchen } from '../../../../entities/Kitchen/server/update'

export default defineEventHandler(async (event) => {
  const { reference, uid } = await requireKitchenRead(event)
  return updateKitchen(reference.firestore, uid, reference.id, await readBody(event))
})
