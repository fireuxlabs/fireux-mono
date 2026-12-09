// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/detail.get.ts
import { defineEventHandler } from 'h3'
import { requireKitchenRead } from '../../../../entities/Kitchen/server/require-read'

export default defineEventHandler(async (event) => {
  const { kitchen, manager } = await requireKitchenRead(event)
  return {
    ...kitchen,
    editingAvailable: manager,
    menuAvailable: manager,
    publicMenuAvailable: manager,
    servicesAvailable: manager,
    ordersAvailable: manager,
  }
})
