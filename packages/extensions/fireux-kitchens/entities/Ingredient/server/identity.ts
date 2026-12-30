// packages/extensions/fireux-kitchens/entities/Ingredient/server/identity.ts
import type { CollectionReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { foldIdentity, type StoredRecord } from './input'
import { isActiveIngredient, MAX_LIBRARY_SIZE, normalizeIngredientAliases } from './normalize'

function terms(data: StoredRecord) {
  return [data.name, ...normalizeIngredientAliases(data.aliases)].map(foldIdentity).filter(Boolean)
}

export async function checkIngredientIdentity(
  transaction: Transaction, library: CollectionReference, id: string, candidate: StoredRecord, creating: boolean,
) {
  const rows = await transaction.get(library.select('name', 'aliases', 'status').limit(MAX_LIBRARY_SIZE + 1))
  if (creating && rows.size >= MAX_LIBRARY_SIZE) throw createError({ statusCode: 409, statusMessage: 'Ingredient library full' })
  if (rows.size > MAX_LIBRARY_SIZE) throw createError({ statusCode: 503 })

  const keys = new Set(terms(candidate))
  for (const row of rows.docs) {
    if (row.id === id) {
      if (creating) throw createError({ statusCode: 409, statusMessage: 'Ingredient ID in use' })
      continue
    }
    const data = row.data()
    if (isActiveIngredient(data) && terms(data).some(key => keys.has(key))) {
      throw createError({ statusCode: 409, statusMessage: 'Ingredient name or alias in use' })
    }
  }
}
