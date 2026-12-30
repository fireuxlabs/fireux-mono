// packages/extensions/fireux-kitchens/entities/Recipe/server/delete.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { readRecipeDetail } from './read'

export async function deleteRecipe(db: Firestore, transaction: Transaction, id: string) {
  await readRecipeDetail(db, id, transaction)
  transaction.delete(db.collection('recipes').doc(id))
}
