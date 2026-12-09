// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/create.post.ts
import { defineEventHandler, readBody, setResponseStatus } from 'h3'
import { createItem } from '../../../../../entities/Kitchen/records/Item/server/create'
import { requireManagedKitchen } from '../../../../../entities/Kitchen/server/require-read'

export default defineEventHandler(async (event) => {
  const { reference, uid } = await requireManagedKitchen(event)
  const item = await createItem(reference, uid, await readBody(event))
  setResponseStatus(event, 201)
  return item
})
