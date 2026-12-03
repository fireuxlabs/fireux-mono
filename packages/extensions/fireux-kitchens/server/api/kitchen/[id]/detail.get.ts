// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/detail.get.ts
import { defineEventHandler } from 'h3'
import { isKitchenDevelopmentWriteTarget } from '../../../kitchen/development-write'
import { requireKitchenRead } from '../../../kitchen/require-read'

export default defineEventHandler(async (event) => {
  const { kitchen } = await requireKitchenRead(event)
  return { ...kitchen, editingAvailable: isKitchenDevelopmentWriteTarget(event) }
})
