// packages/extensions/fireux-kitchens/entities/Recipe/server/read.ts
import type { DocumentReference, DocumentSnapshot, Firestore, Transaction } from 'firebase-admin/firestore'
import { createError, isError } from 'h3'
import type { Recipe, RecipeChanges, RecipeInput } from '../shared/recipe.model'

const recipeFields = ['name', 'description', 'output_preparation_id', 'yield', 'inputs', 'method', 'source']

function invalid(statusMessage: string): never {
  throw createError({ statusCode: 400, statusMessage })
}

function fields(value: unknown, allowed: string[]) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) invalid('Enter Recipe information.')
  if (Object.keys(value).some(key => !allowed.includes(key))) invalid('Unsupported Recipe field.')
  return value as Record<string, unknown>
}

function text(value: unknown, max: number, required = true) {
  if (typeof value !== 'string' || value.length > max || (required && !value.trim())) invalid('Enter valid Recipe text.')
  return value.trim()
}

function id(value: unknown) {
  if (!isFirestoreDocumentId(value)) invalid('Choose a valid record ID.')
  return value
}

function quantity(value: unknown) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) invalid('Enter a positive quantity.')
  return value
}

function inputRow(value: unknown): RecipeInput {
  const row = fields(value, ['kind', 'reference_id', 'quantity', 'unit', 'note'])
  if (row.kind !== 'ingredient' && row.kind !== 'preparation') invalid('Choose Ingredient or Preparation.')
  return {
    kind: row.kind,
    reference_id: id(row.reference_id),
    quantity: quantity(row.quantity),
    unit: text(row.unit, 40),
    ...(row.note !== undefined ? { note: text(row.note, 500, false) } : {}),
  }
}

export function readRecipeChanges(value: unknown): RecipeChanges {
  const source = fields(value, recipeFields)
  if (!Object.keys(source).length) invalid('Enter Recipe changes.')
  const changes: RecipeChanges = {}
  if ('name' in source) changes.name = text(source.name, 140)
  if ('description' in source) changes.description = text(source.description, 2000, false)
  if ('output_preparation_id' in source) {
    changes.output_preparation_id = source.output_preparation_id === null ? null : id(source.output_preparation_id)
  }
  if ('yield' in source) {
    const amount = source.yield === null ? null : fields(source.yield, ['quantity', 'unit'])
    changes.yield = amount ? { quantity: quantity(amount.quantity), unit: text(amount.unit, 40) } : null
  }
  if ('inputs' in source) {
    if (!Array.isArray(source.inputs) || source.inputs.length > 100) invalid('Use up to 100 recipe inputs.')
    changes.inputs = source.inputs.map(inputRow)
  }
  if ('method' in source) {
    if (!Array.isArray(source.method) || source.method.length > 100) invalid('Use up to 100 method steps.')
    changes.method = source.method.map(step => text(step, 4000))
  }
  if ('source' in source) {
    if (source.source === null) changes.source = null
    else {
      const origin = fields(source.source, ['title', 'url'])
      const url = URL.parse(text(origin.url, 2000))
      if (!url || !['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
        invalid('Use an HTTP or HTTPS source URL.')
      }
      changes.source = { title: text(origin.title, 200), url: text(url.href, 2000) }
    }
  }
  return changes
}

export function recipeDocument(fields: RecipeChanges): Omit<Recipe, 'id'> {
  const { name, description, inputs = [], method = [], output_preparation_id, yield: amount, source } = fields
  if (!name) invalid('Enter a Recipe name.')
  return {
    name, inputs, method,
    ...(description !== undefined && { description }),
    ...(output_preparation_id && { output_preparation_id }),
    ...(amount && { yield: amount }),
    ...(source && { source }),
  }
}

function toRecipeResponse(snapshot: DocumentSnapshot): Recipe | undefined {
  const data = snapshot.data()
  if (!data || !Array.isArray(data.inputs) || !Array.isArray(data.method)) return
  const fields = Object.fromEntries(recipeFields.filter(key => Object.hasOwn(data, key)).map(key => [key, data[key]]))
  try {
    return { id: snapshot.id, ...recipeDocument(readRecipeChanges(fields)) }
  } catch (error) {
    if (isError(error) && error.statusCode === 400) return
    throw error
  }
}

export async function readRecipeCollection(db: Firestore, ids: string[]) {
  if (!ids.length) return []
  const collection = db.collection('recipes')
  const docs = await db.getAll(...ids.map(id => collection.doc(id)))
  return docs.flatMap(doc => toRecipeResponse(doc) ?? [])
}

export async function readRecipeDetail(reference: DocumentReference, transaction?: Transaction) {
  const snapshot = transaction ? await transaction.get(reference) : await reference.get()
  const recipe = toRecipeResponse(snapshot)
  if (!recipe) throw createError({ statusCode: 404, statusMessage: 'Recipe not found' })
  return { snapshot, recipe }
}
