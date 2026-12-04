// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/create.post.ts
import { defineEventHandler, readBody, setResponseStatus } from 'h3'
import { createItem } from '../../../../kitchen/records/item/create'
import { requireKitchenDevelopmentWrite } from '../../../../kitchen/development-write'

export default defineEventHandler(async (event) => {
  const { reference, uid } = await requireKitchenDevelopmentWrite(event)
  const item = await createItem(reference, uid, await readBody(event))
  setResponseStatus(event, 201)
  return item
})
