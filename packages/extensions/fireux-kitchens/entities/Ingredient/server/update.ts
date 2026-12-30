// packages/extensions/fireux-kitchens/entities/Ingredient/server/update.ts
import { FieldValue, type Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { IngredientRead, IngredientUpdate } from '../shared/ingredient.model'
import { checkIngredientIdentity } from './identity'
import { normalizeIngredientInput } from './input'
import { isActiveIngredient } from './normalize'
import { readIngredientDetail } from './read'

export async function updateIngredient(db: Firestore, uid: string, id: string, input: IngredientUpdate): Promise<IngredientRead> {
  if (!isFirestoreDocumentId(uid) || !isFirestoreDocumentId(id)) throw createError({ statusCode: 400 })
  const changes = normalizeIngredientInput(input)
  const library = db.collection('ingredients')
  const reference = library.doc(id)

  await db.runTransaction(async transaction => {
    const current = (await transaction.get(reference)).data()
    if (!current || !isActiveIngredient(current)) throw createError({ statusCode: 404 })
    const { name, aliases, category, image_url } = current
    const fields = normalizeIngredientInput({ name, aliases, category, image_url, ...changes }, true)
    await checkIngredientIdentity(transaction, library, id, fields, false)
    transaction.update(reference, {
      ...fields, schema_version: 3, updated: { at: FieldValue.serverTimestamp(), by: uid },
    })
  })
  return readIngredientDetail(db, id)
}
