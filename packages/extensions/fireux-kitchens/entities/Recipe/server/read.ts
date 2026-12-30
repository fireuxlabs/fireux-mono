// packages/extensions/fireux-kitchens/entities/Recipe/server/read.ts
import type { DocumentReference, DocumentSnapshot, Firestore, Transaction } from 'firebase-admin/firestore'
import { createError, isError } from 'h3'
import type { RecipeCreate, RecipeRead, RecipeInput, RecipeUpdate } from '../shared/recipe.model'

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

function readRecipeFields(source: Record<string, unknown>): Partial<RecipeCreate> {
  const changes: Partial<RecipeCreate> = {}
  if ('name' in source) changes.name = text(source.name, 140)
  if ('description' in source) changes.description = text(source.description, 2000, false)
  if ('output_preparation_id' in source) {
    changes.output_preparation_id = id(source.output_preparation_id)
  }
  if ('yield' in source) {
    const amount = fields(source.yield, ['quantity', 'unit'])
    changes.yield = { quantity: quantity(amount.quantity), unit: text(amount.unit, 40) }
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
    const origin = fields(source.source, ['title', 'url'])
    const url = URL.parse(text(origin.url, 2000))
    if (!url || !['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
      invalid('Use an HTTP or HTTPS source URL.')
    }
    changes.source = { title: text(origin.title, 200), url: text(url.href, 2000) }
  }
  return changes
}

export function recipeDocument(value: unknown): Omit<RecipeRead, 'id'> {
  const source = fields(value, recipeFields)
  const { name, description = '', inputs = [], method = [], ...optional } = readRecipeFields(source)
  if (!name) invalid('Enter a Recipe name.')
  return { name, description, inputs, method, ...optional }
}

const clearable = ['output_preparation_id', 'yield', 'source'] as const

export function readRecipeChanges(value: unknown): RecipeUpdate {
  const source = { ...fields(value, recipeFields) }
  if (!Object.keys(source).length) invalid('Enter Recipe changes.')
  const cleared: RecipeUpdate = {}
  for (const key of clearable) {
    if (source[key] === null) {
      cleared[key] = null
      delete source[key]
    }
  }
  return { ...readRecipeFields(source), ...cleared }
}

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
  if (!ids.length) return []
  const collection = db.collection('recipes')
  const docs = await db.getAll(...ids.map(id => collection.doc(id)), { fieldMask: recipeFields })
  return docs.flatMap(doc => toRecipeRead(doc) ?? [])
}

export async function readRecipeDetail(reference: DocumentReference, transaction?: Transaction) {
  const snapshot = transaction
    ? await transaction.get(reference)
    : (await reference.firestore.getAll(reference, { fieldMask: recipeFields }))[0]
  const recipe = snapshot && toRecipeRead(snapshot)
  if (!recipe) throw createError({ statusCode: 404, statusMessage: 'Recipe not found' })
  return recipe
}
