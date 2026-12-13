// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/index.post.ts
import { defineEventHandler, readBody, setResponseStatus } from 'h3'
import { requireKitchenWorkspace } from '../../../../../entities/Kitchen/server/require-read'
import { createMenu } from '../../../../../entities/Menu/server/create'

export default defineEventHandler(async (event) => {
  const { reference, uid } = await requireKitchenWorkspace(event)
  const menu = await createMenu(reference, uid, await readBody(event))
  setResponseStatus(event, 201)
  return menu
})
