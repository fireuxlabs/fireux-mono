// packages/extensions/fireux-kitchens/src/runtime/ingredient/models/ingredient.model.ts
import type { FireuxStamps } from 'fireux-core/runtime/models/utils/stamps.model'
import type { IngredientCategory } from '../../../../entities/Ingredient/shared/ingredient-taxonomy'

/** Canonical culinary identity. Supplier offers and Kitchen usage reference it. */
export type Ingredient = FireuxStamps & {
  id: string
  name: string
  slug: string
  aliases: string[]
  category: IngredientCategory
  image_url?: string
}
