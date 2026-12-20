// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/[itemId].patch.ts
import { createError, getRouterParam, defineEventHandler, readBody } from 'h3'
import { updateItem } from '../../../../../entities/Kitchen/records/Item/server/update'
import { requireKitchenWorkspace } from '../../../../../entities/Kitchen/server/read'

export default defineEventHandler(async (event) => {
  const scope = await requireKitchenWorkspace(event)
  return updateItem(scope, async () => {
    const id = getRouterParam(event, 'itemId', { decode: true })
    if (!isFirestoreDocumentId(id)) {
      throw createError({ statusCode: 400, statusMessage: 'Invalid Item ID' })
    }
    return { id, input: await readBody(event) }
  })
})
