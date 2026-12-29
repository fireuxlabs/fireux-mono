// packages/extensions/fireux-kitchens/entities/Recipe/server/delete.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { readRecipeDetail } from './read'

export async function deleteRecipe(reference: DocumentReference, transaction: Transaction) {
  await readRecipeDetail(reference, transaction)
  transaction.delete(reference)
}
