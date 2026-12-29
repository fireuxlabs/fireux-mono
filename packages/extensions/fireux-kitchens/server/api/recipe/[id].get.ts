// packages/extensions/fireux-kitchens/server/api/recipe/[id].get.ts
import { defineEventHandler } from 'h3'
import { readRecipeDetail } from '../../../entities/Recipe/server/read'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'recipe', 'recipes', 'read')
  await scope.check()
  const { recipe } = await readRecipeDetail(scope.reference)
  return recipe
})
