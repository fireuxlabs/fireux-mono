// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menu-import.post.ts
import { defineEventHandler, readBody } from 'h3'
import { importMenu } from '../../../../entities/Menu/server/import'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'kitchen', 'kitchens', 'edit')
  const input = await readBody(event, { strict: true })
  return scope.reference.firestore.runTransaction(async transaction => {
    await scope.check(transaction)
    return importMenu(scope.reference, transaction, input)
  })
})
