// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/[menuId].patch.ts
import { defineEventHandler, readBody } from 'h3'
import { requireKitchenDevelopmentWrite } from '../../../../kitchen/development-write'
import { changeManagedMenu } from '../../../../menu/manage'

export default defineEventHandler(async (event) => {
  const { reference, uid } = await requireKitchenDevelopmentWrite(event)
  return changeManagedMenu(reference, uid, requireDocumentId(event, 'Invalid Menu ID', 'menuId'), await readBody(event))
})
