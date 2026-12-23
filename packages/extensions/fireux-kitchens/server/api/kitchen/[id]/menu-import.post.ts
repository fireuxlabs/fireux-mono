// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menu-import.post.ts
import { defineEventHandler, readBody } from 'h3'
import { requireKitchenWorkspace } from '../../../../entities/Kitchen/server/read'
import { importMenu } from '../../../../entities/Menu/server/import'

export default defineEventHandler(async event => {
  const scope = await requireKitchenWorkspace(event)
  return importMenu(scope, await readBody(event, { strict: true }))
})
