// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/shift.get.ts
import { defineEventHandler } from 'h3'
import { readKitchenDetail } from '../../../../entities/Kitchen/server/read'
import { readShiftEntries } from '../../../../entities/Kitchen/records/Shift/server/read'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'kitchen', 'kitchens', 'read')
  await scope.check()
  const { reference, kitchen } = await readKitchenDetail(scope.reference)
  return { entries: await readShiftEntries(reference), kitchenName: kitchen.name, currency: kitchen.identity.currency }
})
