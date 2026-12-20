// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/index.post.ts
import { defineEventHandler, readBody, setResponseStatus } from 'h3'
import { createItem } from '../../../../../entities/Kitchen/records/Item/server/create'
import { requireKitchenWorkspace } from '../../../../../entities/Kitchen/server/read'

export default defineEventHandler(async (event) => {
  const scope = await requireKitchenWorkspace(event)
  const item = await createItem(scope, () => readBody(event))
  setResponseStatus(event, 201)
  return item
})
