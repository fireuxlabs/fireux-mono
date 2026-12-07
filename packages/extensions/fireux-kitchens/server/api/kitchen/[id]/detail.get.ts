// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/detail.get.ts
import { defineEventHandler } from 'h3'
import { hasMiseboxKitchenWorkspace } from '../../../kitchen/read-scope'
import { requireKitchenRead } from '../../../kitchen/require-read'

export default defineEventHandler(async (event) => {
  const { kitchen, owned } = await requireKitchenRead(event)
  const workspace = hasMiseboxKitchenWorkspace(event)
  return {
    ...kitchen,
    editingAvailable: owned && workspace,
    menuAvailable: owned && workspace,
    publicMenuAvailable: owned && workspace,
    servicesAvailable: workspace,
    ordersAvailable: owned && workspace,
  }
})
