// packages/extensions/fireux-kitchens/entities/Recipe/server/create.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { readRecipeChanges, recipeDocument } from './read'

export function createRecipe(db: Firestore, transaction: Transaction, input: unknown) {
  const document = recipeDocument(readRecipeChanges(input))
  const reference = db.collection('recipes').doc()
  transaction.create(reference, document)
  return { id: reference.id, ...document }
}
