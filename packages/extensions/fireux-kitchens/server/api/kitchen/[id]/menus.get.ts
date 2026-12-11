// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus.get.ts
import { createError, defineEventHandler } from 'h3'
import { hasMiseboxKitchenWorkspace } from '../../../../entities/Kitchen/server/read-scope'
import { requireKitchenRead } from '../../../../entities/Kitchen/server/require-read'
import { readKitchenMenus } from '../../../../entities/Menu/server/read'

export default defineEventHandler(async (event) => {
  if (!hasMiseboxKitchenWorkspace(event)) {
    throw createError({ statusCode: 503, statusMessage: 'Kitchen Menus are unavailable for this App' })
  }
  const { reference, kitchen, manager } = await requireKitchenRead(event)
  return { ...await readKitchenMenus(reference.collection('menus')), kitchenName: kitchen.name, detailAvailable: manager }
})
