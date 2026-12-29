// packages/extensions/fireux-kitchens/entities/Recipe/server/update.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { readRecipeChanges, readRecipeDetail, recipeDocument } from './read'

export async function updateRecipe(reference: DocumentReference, transaction: Transaction, input: unknown) {
  const { snapshot, recipe } = await readRecipeDetail(reference, transaction)
  const changes = readRecipeChanges(input)
  const saved = recipeDocument({ ...recipe, ...changes })
  if (Object.values(changes).includes(null)) {
    // A null optional field clears it. Preserve fields outside the editable projection.
    const document = snapshot.data()!
    for (const [key, value] of Object.entries(changes)) {
      if (value === null) delete document[key]
      else document[key] = value
    }
    transaction.set(reference, document)
  } else {
    transaction.update(reference, changes)
  }
  return { id: reference.id, ...saved }
}
