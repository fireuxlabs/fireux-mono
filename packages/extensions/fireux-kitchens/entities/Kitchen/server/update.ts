// packages/extensions/fireux-kitchens/entities/Kitchen/server/update.ts
import type { WorkspaceEntityScope } from 'fireux-workspace/server/read'
import { isCurrency } from 'fireux-core/currency'
import { createError } from 'h3'
import type { KitchenChanges } from '../shared/kitchen.model'
import { readKitchenDetail } from './read'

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

export async function updateKitchen(scope: WorkspaceEntityScope, readInput: () => Promise<unknown>) {
  return scope.collection.firestore.runTransaction(async (transaction) => {
    const { reference, kitchen } = await readKitchenDetail(scope, transaction)

    const { currency, visible, ...fields } = readChanges(await readInput())
    if (currency && kitchen.identity.currency && currency !== kitchen.identity.currency) {
      throw createError({ statusCode: 409, statusMessage: 'Changing a configured Kitchen currency is unavailable.' })
    }

    const identity = {
      ...(currency && { currency }),
      ...(visible !== undefined && { visible }),
    }
    const changes = { ...fields, ...(Object.keys(identity).length && { identity }) }
    transaction.set(reference, changes, { merge: true })
    return changes
  })
}
