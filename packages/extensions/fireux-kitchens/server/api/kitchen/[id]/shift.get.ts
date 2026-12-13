// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/shift.get.ts
import { defineEventHandler } from 'h3'
import { requireKitchenWorkspace } from '../../../../entities/Kitchen/server/require-read'
import { readShiftEntries } from '../../../../entities/Kitchen/records/Shift/server/read'

export default defineEventHandler(async (event) => {
  const { reference, kitchen } = await requireKitchenWorkspace(event)
  return { entries: await readShiftEntries(reference), kitchenName: kitchen.name, currency: kitchen.currency }
})
