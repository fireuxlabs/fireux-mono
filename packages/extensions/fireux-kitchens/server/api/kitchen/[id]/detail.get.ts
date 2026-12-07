// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/detail.get.ts
import { defineEventHandler } from 'h3'
import { isKitchenDevelopmentWriteTarget } from '../../../kitchen/development-write'
import { isKitchenMenuReadTarget, isKitchenMenuWriteTarget, isKitchenPublicMenuTarget } from '../../../kitchen/digital-menu-access'
import { isMiseboxKitchenInspection } from '../../../kitchen/misebox-inspection'
import { requireKitchenRead } from '../../../kitchen/require-read'

export default defineEventHandler(async (event) => {
  const { kitchen } = await requireKitchenRead(event)
  return {
    ...kitchen,
    editingAvailable: isKitchenMenuWriteTarget(event),
    menuAvailable: isKitchenMenuReadTarget(event),
    publicMenuAvailable: isKitchenPublicMenuTarget(event),
    servicesAvailable: isMiseboxKitchenInspection(event),
    ordersAvailable: isKitchenDevelopmentWriteTarget(event),
  }
})
