// packages/extensions/fireux-kitchens/entities/Recipe/server/create.ts
import type { Firestore } from 'firebase-admin/firestore'
import type { RecipeCreate, RecipeRead } from '../shared/recipe.model'
import { recipeDocument } from './input'

export async function createRecipe(db: Firestore, input: RecipeCreate): Promise<RecipeRead> {
  const document = recipeDocument(input)
  const reference = await db.collection('recipes').add(document)
  return { id: reference.id, ...document }
}
