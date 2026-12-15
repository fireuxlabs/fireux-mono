// packages/extensions/fireux-kitchens/entities/Kitchen/server/update.ts
import type { DocumentReference } from 'firebase-admin/firestore'
import { isCurrency } from 'fireux-core/currency'
import { createError } from 'h3'
import type { Kitchen } from '../shared/kitchen.model'
import { projectKitchen, readKitchen } from './read'

type KitchenChanges = Partial<Kitchen>

function readChanges(input: unknown): KitchenChanges {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw createError({ statusCode: 400, statusMessage: 'Provide Kitchen changes.' })
  }

  const fields = Object.entries(input)
  if (!fields.length || fields.some(([field]) => !['name', 'description', 'currency', 'visible'].includes(field))) {
    throw createError({ statusCode: 400, statusMessage: 'Provide supported Kitchen changes.' })
  }

  const { name, description, currency, visible } = input as Record<string, unknown>
  if (name !== undefined && (typeof name !== 'string' || !name.trim() || name.trim().length > 80)) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a kitchen name of up to 80 characters.' })
  }
  if (description !== undefined && (typeof description !== 'string' || description.trim().length > 500)) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a description of up to 500 characters.' })
  }
  if (currency !== undefined && !isCurrency(currency)) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a supported currency code such as CHF.' })
  }
  if (visible !== undefined && typeof visible !== 'boolean') {
    throw createError({ statusCode: 400, statusMessage: 'Choose a visibility value.' })
  }

  return {
    ...(typeof name === 'string' && { name: name.trim() }),
    ...(typeof description === 'string' && { description: description.trim() }),
    ...(typeof currency === 'string' && { currency }),
    ...(typeof visible === 'boolean' && { visible }),
  }
}

export async function updateKitchen(reference: DocumentReference, uid: string, readInput: () => Promise<unknown>) {
  return reference.firestore.runTransaction(async (transaction) => {
    const existing = await readKitchen(reference, uid, transaction)
    const kitchen = projectKitchen(existing)
    if (!kitchen) throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })

    const changes = readChanges(await readInput())
    if (changes.currency && kitchen.currency && changes.currency !== kitchen.currency) {
      throw createError({ statusCode: 409, statusMessage: 'Changing a configured Kitchen currency is unavailable.' })
    }

    transaction.update(reference, changes)
    return changes
  })
}
