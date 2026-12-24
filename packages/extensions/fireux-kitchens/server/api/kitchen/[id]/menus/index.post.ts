// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/index.post.ts
import { defineEventHandler, readBody, setResponseStatus } from 'h3'
import { requireKitchenWorkspace } from '../../../../../entities/Kitchen/server/read'
import { createMenu } from '../../../../../entities/Menu/server/create'

export default defineEventHandler(async (event) => {
  const scope = await requireKitchenWorkspace(event)
  const result = await createMenu(scope, await readBody(event, { strict: true }))
  setResponseStatus(event, 201)
  return result
})
