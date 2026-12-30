// packages/extensions/fireux-kitchens/entities/Recipe/server/update.ts
import { FieldValue, type Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { RecipeRead, RecipeUpdate } from '../shared/recipe.model'
import { readRecipeChanges } from './input'
import { readRecipeDetail, toRecipeRead } from './read'

export async function updateRecipe(db: Firestore, id: string, input: RecipeUpdate): Promise<RecipeRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Recipe ID' })
  const changes = readRecipeChanges(input)
  const reference = db.collection('recipes').doc(id)
  const snapshot = await reference.get()
  if (!toRecipeRead(snapshot)) throw createError({ statusCode: 404, statusMessage: 'Recipe not found' })

  const fields = Object.fromEntries(Object.entries(changes).map(([key, value]) =>
    [key, value === null ? FieldValue.delete() : value]))
  await reference.update(fields, { lastUpdateTime: snapshot.updateTime })
  return readRecipeDetail(db, id)
}
