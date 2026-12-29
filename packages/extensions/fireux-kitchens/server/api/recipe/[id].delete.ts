// packages/extensions/fireux-kitchens/server/api/recipe/[id].delete.ts
import { defineEventHandler, sendNoContent } from 'h3'
import { deleteRecipe } from '../../../entities/Recipe/server/delete'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'recipe', 'recipes', 'delete')
  await scope.reference.firestore.runTransaction(async transaction => {
    await scope.check(transaction)
    await deleteRecipe(scope.reference, transaction)
  })
  return sendNoContent(event)
})
