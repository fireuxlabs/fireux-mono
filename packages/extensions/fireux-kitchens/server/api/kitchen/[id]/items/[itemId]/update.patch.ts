// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/[itemId]/update.patch.ts
import { createError, getRouterParam, defineEventHandler, readBody } from 'h3'
import { updateItem } from '../../../../../../entities/Kitchen/records/Item/server/update'
import { requireKitchenTarget } from '../../../../../../entities/Kitchen/server/require-read'
import { hasMiseboxKitchenWorkspace } from '../../../../../../entities/Kitchen/server/read-scope'

export default defineEventHandler(async (event) => {
  if (!hasMiseboxKitchenWorkspace(event)) {
    throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  }
  const { reference, uid } = await requireKitchenTarget(event)
  return updateItem(reference, uid, async () => {
    const id = getRouterParam(event, 'itemId', { decode: true })
    if (!isFirestoreDocumentId(id)) {
      throw createError({ statusCode: 400, statusMessage: 'Invalid Item ID' })
    }
    return { id, input: await readBody(event) }
  })
})
