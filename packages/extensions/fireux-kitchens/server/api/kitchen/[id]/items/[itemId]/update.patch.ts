// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/[itemId]/update.patch.ts
import { createError, getRouterParam, defineEventHandler, readBody } from 'h3'
import { updateItem } from '../../../../../kitchen/records/item/update'
import { requireOwnedKitchen } from '../../../../../kitchen/require-read'

export default defineEventHandler(async (event) => {
  const { reference, uid } = await requireOwnedKitchen(event)
  const id = getRouterParam(event, 'itemId', { decode: true })
  if (!id || id !== id.trim() || !isFirestoreDocumentId(id)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Item ID' })
  }
  return updateItem(reference, uid, id, await readBody(event))
})
