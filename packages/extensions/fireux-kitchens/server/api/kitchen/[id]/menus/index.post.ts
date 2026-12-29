// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/index.post.ts
import { defineEventHandler, readBody, setResponseStatus } from 'h3'
import { createMenu } from '../../../../../entities/Menu/server/create'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'kitchen', 'kitchens', 'edit')
  const input = await readBody(event, { strict: true })
  const saved = await scope.reference.firestore.runTransaction(async transaction => {
    await scope.check(transaction)
    return createMenu(scope.reference, transaction, input)
  })
  setResponseStatus(event, 201)
  return saved
})
