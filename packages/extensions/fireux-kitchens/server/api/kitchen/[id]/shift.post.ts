// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/shift.post.ts
import { defineEventHandler, readBody } from 'h3'
import { requireKitchenRead } from '../../../../entities/Kitchen/server/require-read'
import { saveShiftEntry } from '../../../../entities/Kitchen/records/Shift/server/update'

export default defineEventHandler(async (event) => {
  const { reference, uid } = await requireKitchenRead(event)
  return saveShiftEntry(reference, uid, await readBody(event))
})
