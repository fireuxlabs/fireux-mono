// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/index.post.ts
import { defineEventHandler } from 'h3'
import { requireKitchenWorkspace } from '../../../../../entities/Kitchen/server/read'
import { createKitchenMenus } from '../../../../../entities/Menu/server/create'

export default defineEventHandler(async (event) => {
  const scope = await requireKitchenWorkspace(event)
  return createKitchenMenus(scope)
})
