// packages/extensions/fireux-kitchens/server/api/kitchen/[id].get.ts
import { defineEventHandler } from 'h3'
import { requireKitchenRead } from '../../../entities/Kitchen/server/require-read'

export default defineEventHandler(async (event) => {
  const { kitchen } = await requireKitchenRead(event)
  return kitchen
})
