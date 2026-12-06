// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/index.post.ts
import { defineEventHandler, readBody, setResponseStatus } from 'h3'
import { requireKitchenDevelopmentWrite } from '../../../../kitchen/development-write'
import { createMenuDraft } from '../../../../menu/manage'

export default defineEventHandler(async (event) => {
  const { reference, uid } = await requireKitchenDevelopmentWrite(event)
  const menu = await createMenuDraft(reference, uid, await readBody(event))
  setResponseStatus(event, 201)
  return menu
})
