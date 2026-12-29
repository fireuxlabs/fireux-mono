// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menu-import.post.ts
import { defineEventHandler, readBody, setResponseStatus } from 'h3'
import { importMenu } from '../../../../entities/Menu/server/import'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'kitchen', 'kitchens', 'edit')
  const input = await readBody(event, { strict: true })
  const saved = await scope.reference.firestore.runTransaction(async transaction => {
    await scope.check(transaction)
    return importMenu(scope.reference, transaction, input)
  })
  setResponseStatus(event, 201)
  return saved
})
