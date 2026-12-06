// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/[menuId].get.ts
import { defineEventHandler } from 'h3'
import { requireKitchenDevelopmentWrite } from '../../../../kitchen/development-write'
import { readMenuDraft } from '../../../../menu/draft'

export default defineEventHandler(async (event) => {
  const { reference } = await requireKitchenDevelopmentWrite(event)
  return readMenuDraft(reference, requireDocumentId(event, 'Invalid Menu ID', 'menuId'))
})
