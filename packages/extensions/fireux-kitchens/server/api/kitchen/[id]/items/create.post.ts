// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/create.post.ts
import { defineEventHandler, readBody, setResponseHeader, setResponseStatus } from 'h3'
import { createItem, requireItemWrite } from '../../../../item/write'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { reference, uid } = await requireItemWrite(event)
  const item = await createItem(reference, uid, await readBody(event))
  setResponseStatus(event, 201)
  return item
})
