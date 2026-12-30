// packages/extensions/fireux-kitchens/server/api/recipe/index.get.ts
import { createError, defineEventHandler } from 'h3'
import type { RecipeRead } from '../../../entities/Recipe/shared/recipe.model'

// Private admission is parked. Never fall back to an unrestricted read.
export default defineEventHandler((): RecipeRead[] => {
  throw createError({ statusCode: 503 })
})
