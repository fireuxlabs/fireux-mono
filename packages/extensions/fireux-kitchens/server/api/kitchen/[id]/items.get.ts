// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items.get.ts
import { createError, defineEventHandler } from 'h3'
import { readItemCollection } from '../../../../entities/Kitchen/records/Item/server/read'
import { hasMiseboxKitchenWorkspace } from '../../../../entities/Kitchen/server/read-scope'
import { requireKitchenRead } from '../../../../entities/Kitchen/server/require-read'

export default defineEventHandler(async (event) => {
  if (!hasMiseboxKitchenWorkspace(event)) {
    throw createError({ statusCode: 503, statusMessage: 'Kitchen Items are unavailable for this App' })
  }
  const { reference, kitchen } = await requireKitchenRead(event)
  return { ...await readItemCollection(reference), kitchenName: kitchen.name, currency: kitchen.currency }
})
