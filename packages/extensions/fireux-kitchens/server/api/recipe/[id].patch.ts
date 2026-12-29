// packages/extensions/fireux-kitchens/server/api/recipe/[id].patch.ts
import { defineEventHandler, readBody } from 'h3'
import { updateRecipe } from '../../../entities/Recipe/server/update'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'recipe', 'recipes', 'edit')
  const input = await readBody(event)
  return scope.reference.firestore.runTransaction(async transaction => {
    await scope.check(transaction)
    return updateRecipe(scope.reference, transaction, input)
  })
})
