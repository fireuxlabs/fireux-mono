// packages/extensions/fireux-kitchens/src/runtime/ingredient/server/normalize.ts
import { isFirestoreDocumentId } from 'fireux-core/runtime/server/utils/ids/path'
import { readIngredientCategory } from '../../../../entities/Ingredient/server/category-migration'
import { normalizeIngredientAliases } from '../../../../entities/Ingredient/server/normalize'
import { IngredientDefaults, type Ingredient } from '../utils/ingredient.ts'

const text = (value: unknown) => String(value ?? '').trim()

export function normalizeIngredient(document: {
  id: string
  data: () => Record<string, unknown> | undefined
}): Ingredient | null {
  const source = document.data() || {}
  const id = text(document.id)
  const name = text(source.name)
  if (!isFirestoreDocumentId(id) || !name) return null

  const category = readIngredientCategory(id, source)
  if (!category) return null

  return {
    id,
    slug: text(source.slug) || id,
    name,
    aliases: normalizeIngredientAliases(source.aliases),
    category,
    image_url: text(source.image_url),
    created: (source.created ||
      IngredientDefaults.created) as Ingredient['created'],
    updated: (source.updated ||
      IngredientDefaults.updated) as Ingredient['updated'],
  }
}
