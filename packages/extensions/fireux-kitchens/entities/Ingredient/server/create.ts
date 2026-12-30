// packages/extensions/fireux-kitchens/entities/Ingredient/server/create.ts
import { FieldValue, type Firestore, type Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { IngredientCreate, IngredientRead } from '../shared/ingredient.model'
import { checkIngredientIdentity } from './identity'
import { normalizeIngredientInput } from './input'
import { ingredientSlug } from './normalize'

export async function createIngredient(
  db: Firestore, transaction: Transaction, actor: { uid: string; appId: string }, input: IngredientCreate,
): Promise<IngredientRead> {
  if (!isFirestoreDocumentId(actor.uid) || !isFirestoreDocumentId(actor.appId)) throw createError({ statusCode: 400 })
  const fields = normalizeIngredientInput(input, true) as Required<IngredientCreate>
  const slug = ingredientSlug(fields.name)
  if (!isFirestoreDocumentId(slug)) throw createError({ statusCode: 400, statusMessage: 'Invalid Ingredient slug' })

  const library = db.collection('ingredients')
  await checkIngredientIdentity(transaction, library, slug, fields, true)
  const stamp = { at: FieldValue.serverTimestamp(), by: actor.uid }
  transaction.create(library.doc(slug), {
    ...fields, slug, schema_version: 3, status: 'active',
    created: { ...stamp, app_id: actor.appId }, updated: stamp,
  })
  return { id: slug, description: '', slug, ...fields }
}
