// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/index.post.ts
import { defineEventHandler, readBody, readRawBody, setResponseStatus } from 'h3'
import { requireKitchenWorkspace } from '../../../../../entities/Kitchen/server/read'
import { createKitchenMenus } from '../../../../../entities/Menu/server/create'

export default defineEventHandler(async (event) => {
  const scope = await requireKitchenWorkspace(event)
  // Only a bodyless request selects the defaults, even if a payload parses as undefined.
  const input = await readRawBody(event) ? (await readBody(event, { strict: true }) ?? null) : undefined
  const result = await createKitchenMenus(scope, input)
  if ('id' in result) setResponseStatus(event, 201)
  return result
})
