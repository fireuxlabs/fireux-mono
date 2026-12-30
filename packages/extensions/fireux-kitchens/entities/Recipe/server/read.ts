// packages/extensions/fireux-kitchens/entities/Recipe/server/read.ts
import type { DocumentSnapshot, Firestore, Transaction } from 'firebase-admin/firestore'
import { createError, isError } from 'h3'
import type { RecipeRead } from '../shared/recipe.model'
import { clearable, recipeDocument, recipeFields } from './input'

export function projectRecipe(data: Record<string, unknown>) {
  const stored = Object.fromEntries(recipeFields.filter(key => Object.hasOwn(data, key)).map(key => [key, data[key]]))
  for (const key of clearable) {
    if (stored[key] === null) delete stored[key]
  }
  return recipeDocument(stored)
}

export function toRecipeRead(snapshot: DocumentSnapshot): RecipeRead | undefined {
  const data = snapshot.data()
  if (!data || !Array.isArray(data.inputs) || !Array.isArray(data.method)) return
  try {
    return { id: snapshot.id, ...projectRecipe(data) }
  } catch (error) {
    if (isError(error) && error.statusCode === 400) return
    throw error
  }
}

export async function readRecipeCollection(db: Firestore, ids: string[]): Promise<RecipeRead[]> {
  if (!Array.isArray(ids) || !ids.every(isFirestoreDocumentId)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Recipe ID' })
  }
  if (!ids.length) return []
  const collection = db.collection('recipes')
  const docs = await db.getAll(...ids.map(id => collection.doc(id)), { fieldMask: recipeFields })
  return docs.flatMap(doc => toRecipeRead(doc) ?? [])
}

export async function readRecipeDetail(db: Firestore, id: string, transaction?: Transaction) {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Recipe ID' })
  const reference = db.collection('recipes').doc(id)
  const snapshot = transaction
    ? await transaction.get(reference)
    : (await db.getAll(reference, { fieldMask: recipeFields }))[0]
  const recipe = snapshot && toRecipeRead(snapshot)
  if (!recipe) throw createError({ statusCode: 404, statusMessage: 'Recipe not found' })
  return recipe
}
