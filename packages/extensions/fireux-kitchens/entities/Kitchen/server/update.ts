// packages/extensions/fireux-kitchens/entities/Kitchen/server/update.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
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

  const result = Object.keys(fields).length ? readEntityFields(fields) : { changes: {} }
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })
  return {
    ...result.changes,
    ...(typeof translation === 'boolean' && { translation }),
    ...(typeof currency === 'string' && { currency }),
    ...(typeof visible === 'boolean' && { visible }),
  }
}

export async function updateKitchen(reference: DocumentReference, transaction: Transaction, input: unknown, signInProvider?: string) {
  const { kitchen } = await readKitchenDetail(reference, transaction)

  const { currency, visible, translation, ...fields } = readChanges(input)
  if (currency && kitchen.identity.currency && currency !== kitchen.identity.currency) {
    throw createError({ statusCode: 409, statusMessage: 'Changing a configured Kitchen currency is unavailable.' })
  }

  if (visible && (!signInProvider || signInProvider === 'anonymous')) {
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
}
