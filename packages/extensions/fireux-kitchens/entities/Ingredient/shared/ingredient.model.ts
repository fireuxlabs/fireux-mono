// packages/extensions/fireux-kitchens/entities/Ingredient/shared/ingredient.model.ts
import type { IngredientCategory } from './ingredient-taxonomy'

export type Ingredient = {
  name: string
  description: string
  slug: string
  aliases: string[]
  category: IngredientCategory
  image_url?: string
}

export type IngredientCreate = {
  name: string
  aliases?: string[]
  category: IngredientCategory
  image_url?: string
}

export type IngredientRead = Ingredient & {
  id: string
}

export type IngredientUpdate = {
  name?: string
  aliases?: string[]
  category?: IngredientCategory
  image_url?: string
}
