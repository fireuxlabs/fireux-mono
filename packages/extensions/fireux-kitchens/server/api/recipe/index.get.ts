// packages/extensions/fireux-kitchens/server/api/recipe/index.get.ts
import { defineEventHandler } from 'h3'
import { readRecipeCollection } from '../../../entities/Recipe/server/read'

export default defineEventHandler(async (event) => {
  const access = await requireEntityAccess(event, 'recipe', 'list')
  return readRecipeCollection(useFirestoreServer(event), await access.ids())
})
