// packages/extensions/fireux-kitchens/entities/Ingredient/server/read.ts
import type { DocumentSnapshot, Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { IngredientRead } from '../shared/ingredient.model'
import { readIngredientCategory } from './category-migration'
import { isActiveIngredient, MAX_LIBRARY_SIZE, normalizeIngredientAliases } from './normalize'

const fields = ['name', 'slug', 'aliases', 'category', 'schema_version', 'image_url', 'status']

function toIngredientRead(doc: DocumentSnapshot): IngredientRead | undefined {
  const data = doc.data()
  if (!data || !isActiveIngredient(data) || !isFirestoreDocumentId(doc.id)) return
  const category = readIngredientCategory(doc.id, data)
  if (!category || typeof data.name !== 'string' || !data.name.trim()) return

  return {
    id: doc.id,
    name: data.name.trim(),
    description: '',
    slug: typeof data.slug === 'string' && data.slug.trim() ? data.slug.trim() : doc.id,
    aliases: normalizeIngredientAliases(data.aliases),
    category,
    ...(typeof data.image_url === 'string' && { image_url: data.image_url }),
  }
}

export async function readIngredientCollection(db: Firestore) {
  const { docs } = await db.collection('ingredients').select(...fields).limit(MAX_LIBRARY_SIZE + 1).get()
  if (docs.length > MAX_LIBRARY_SIZE) throw createError({ statusCode: 503 })
  return docs.map(toIngredientRead).filter(record => record !== undefined)
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }))
}

export const { readDetail: readIngredientDetail } = createEntityReader('ingredients', fields, toIngredientRead)
