// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/detail.get.ts
import { defineEventHandler } from 'h3'
import { requireKitchenRead } from '../../../../entities/Kitchen/server/require-read'
import { hasMiseboxKitchenWorkspace } from '../../../../entities/Kitchen/server/read-scope'

export default defineEventHandler(async (event) => {
  const { kitchen } = await requireKitchenRead(event)
  const menusAvailable = hasMiseboxKitchenWorkspace(event)
  return {
    ...kitchen,
    editingAvailable: true,
    menuAvailable: menusAvailable,
    publicMenuAvailable: menusAvailable,
  }
})
