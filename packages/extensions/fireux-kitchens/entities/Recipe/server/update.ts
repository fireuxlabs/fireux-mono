// packages/extensions/fireux-kitchens/entities/Recipe/server/update.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { projectRecipe, readRecipeChanges, toRecipeRead } from './read'

export async function updateRecipe(reference: DocumentReference, transaction: Transaction, input: unknown) {
  const snapshot = await transaction.get(reference)
  const recipe = toRecipeRead(snapshot)
  if (!recipe) throw createError({ statusCode: 404, statusMessage: 'Recipe not found' })
  const changes = readRecipeChanges(input)
  const saved = projectRecipe({ ...recipe, ...changes })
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
