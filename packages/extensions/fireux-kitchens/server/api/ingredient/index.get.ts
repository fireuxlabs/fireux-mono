// packages/extensions/fireux-kitchens/server/api/ingredient/index.get.ts
import { createError, defineEventHandler } from 'h3'
import type { IngredientRead } from '../../../entities/Ingredient/shared/ingredient.model'

// Ingredient library access is not enabled by a Kitchen directory grant.
export default defineEventHandler((): IngredientRead[] => {
  throw createError({ statusCode: 503 })
})
