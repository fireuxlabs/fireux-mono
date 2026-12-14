// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/create.post.ts
import { createError, defineEventHandler, readBody, setResponseStatus } from 'h3'
import { createItem } from '../../../../../entities/Kitchen/records/Item/server/create'
import { hasMiseboxKitchenWorkspace } from '../../../../../entities/Kitchen/server/read-scope'
import { requireKitchenTarget } from '../../../../../entities/Kitchen/server/require-read'

export default defineEventHandler(async (event) => {
  if (!hasMiseboxKitchenWorkspace(event)) {
    throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  }
  const { reference, uid } = await requireKitchenTarget(event)
  const item = await createItem(reference, uid, () => readBody(event))
  setResponseStatus(event, 201)
  return item
})
