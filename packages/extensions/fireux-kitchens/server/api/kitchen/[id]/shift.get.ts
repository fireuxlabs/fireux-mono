// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/shift.get.ts
import { defineEventHandler } from 'h3'
import { readKitchenDetail, requireKitchenWorkspace } from '../../../../entities/Kitchen/server/read'
import { readShiftEntries } from '../../../../entities/Kitchen/records/Shift/server/read'

export default defineEventHandler(async (event) => {
  const scope = await requireKitchenWorkspace(event)
  const { reference, kitchen } = await readKitchenDetail(scope)
  return { entries: await readShiftEntries(reference), kitchenName: kitchen.name, currency: kitchen.identity.currency }
})
