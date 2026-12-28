// packages/extensions/fireux-kitchens/entities/Kitchen/server/update.ts
import { readWorkspaceChanges } from 'fireux-workspace/entity'
import type { WorkspaceEntityScope } from 'fireux-workspace/server/read'
import { isCurrency } from 'fireux-core/currency'
import { createError } from 'h3'
import type { KitchenChanges } from '../shared/kitchen.model'
import { readKitchenDetail } from './read'

function readChanges(input: unknown): KitchenChanges {
  if (!input || typeof input !== 'object' || Array.isArray(input) || !Object.keys(input).length) {
    throw createError({ statusCode: 400, statusMessage: 'Provide Kitchen changes.' })
  }

  const { currency, visible, translation, ...fields } = input as Record<string, unknown>
  if (Object.hasOwn(input, 'currency') && !isCurrency(currency)) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a supported currency code such as CHF.' })
  }
  if (Object.hasOwn(input, 'visible') && typeof visible !== 'boolean') {
    throw createError({ statusCode: 400, statusMessage: 'Choose a visibility value.' })
  }

  if (Object.hasOwn(input, 'translation') && typeof translation !== 'boolean') {
    throw createError({ statusCode: 400, statusMessage: 'Choose a translation preference.' })
  }

  const result = Object.keys(fields).length ? readWorkspaceChanges(fields) : { changes: {} }
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })
  return {
    ...result.changes,
    ...(typeof translation === 'boolean' && { translation }),
    ...(typeof currency === 'string' && { currency }),
    ...(typeof visible === 'boolean' && { visible }),
  }
}

export async function updateKitchen(scope: WorkspaceEntityScope, readInput: () => Promise<unknown>) {
  return scope.collection.firestore.runTransaction(async (transaction) => {
    const { reference, kitchen } = await readKitchenDetail(scope, transaction)

    const { currency, visible, translation, ...fields } = readChanges(await readInput())
    if (currency && kitchen.identity.currency && currency !== kitchen.identity.currency) {
      throw createError({ statusCode: 409, statusMessage: 'Changing a configured Kitchen currency is unavailable.' })
    }

    if (visible && (!scope.signInProvider || scope.signInProvider === 'anonymous')) {
      throw createError({ statusCode: 403, statusMessage: 'Sign in to list published Menus.' })
    }
    const identity = {
      ...(currency && { currency }),
      ...(visible !== undefined && { visible }),
    }
    const changes = {
      ...fields,
      ...(Object.keys(identity).length && { identity }),
      ...(translation !== undefined && { menus: { translation } }),
    }
    transaction.set(reference, changes, { merge: true })
    return {
      ...kitchen, ...fields,
      identity: { ...kitchen.identity, ...identity },
      menus: { ...kitchen.menus, ...changes.menus },
    }
  })
}
