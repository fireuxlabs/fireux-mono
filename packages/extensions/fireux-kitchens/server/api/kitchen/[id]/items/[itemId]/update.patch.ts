// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/[itemId]/update.patch.ts
import { defineEventHandler, readBody } from 'h3'
import { updateItem } from '../../../../../kitchen/records/item/update'
import { requireKitchenDevelopmentWrite } from '../../../../../kitchen/development-write'

export default defineEventHandler(async (event) => {
  const { reference, uid } = await requireKitchenDevelopmentWrite(event)
  const id = requireDocumentId(event, 'Invalid Item ID', 'itemId')
  return updateItem(reference, uid, id, await readBody(event))
})
