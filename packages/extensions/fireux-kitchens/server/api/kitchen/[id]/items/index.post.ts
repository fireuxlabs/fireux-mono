// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/index.post.ts
import { defineEventHandler, readBody, setResponseStatus } from 'h3'
import { createItem } from '../../../../../entities/Item/server/create'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'kitchen', 'kitchens', 'edit')
  const input = await readBody(event)
  const saved = await scope.reference.firestore.runTransaction(async transaction => {
    await scope.check(transaction)
    return createItem(scope.reference, transaction, input)
  })
  setResponseStatus(event, 201)
  return saved
})
