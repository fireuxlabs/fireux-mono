// packages/extensions/fireux-kitchens/src/runtime/ingredient/models/ingredient-create-form.ts
import type { IngredientCategory } from '../../../../entities/Ingredient/shared/ingredient-taxonomy'

export type IngredientCreateForm = {
  name: string
  aliases: string
  category: IngredientCategory
  image_url: string
}

export const createDefaultIngredientForm = (): IngredientCreateForm => ({
  name: '',
  aliases: '',
  category: 'vegetables',
  image_url: '',
})
