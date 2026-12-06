// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/[menuId].patch.ts
import { defineEventHandler, readBody } from 'h3'
import { requireKitchenDevelopmentWrite } from '../../../../kitchen/development-write'
import { changeMenuDraft } from '../../../../menu/draft'

export default defineEventHandler(async (event) => {
  const { reference, uid } = await requireKitchenDevelopmentWrite(event)
  return changeMenuDraft(reference, uid, requireDocumentId(event, 'Invalid Menu ID', 'menuId'), await readBody(event))
})
