// packages/extensions/fireux-kitchens/entities/Kitchen/server/update.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { isCurrency } from 'fireux-core/currency'
import { createError } from 'h3'
import type { KitchenUpdate } from '../shared/kitchen.model'
import { readKitchenSettings } from './parked'

function fields(value: unknown, allowed: string[]) {
  if (!value || typeof value !== 'object' || Array.isArray(value) ||
    !Object.keys(value).length || Object.keys(value).some(key => !allowed.includes(key))) {
    throw createError({ statusCode: 400, statusMessage: 'Provide valid Kitchen changes.' })
  }
  return value as Record<string, unknown>
}

function readChanges(input: unknown): KitchenUpdate {
  const { identity, menus, ...base } = fields(input, ['name', 'description', 'identity', 'menus'])
  const result = Object.keys(base).length ? readEntityFields(base) : { changes: {} }
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })
  const changes: KitchenUpdate = result.changes

  if (identity !== undefined) {
    const patch = fields(identity, ['currency', 'visible'])
    if ('currency' in patch && !isCurrency(patch.currency)) {
      throw createError({ statusCode: 400, statusMessage: 'Enter a supported currency code such as CHF.' })
    }
    if ('visible' in patch && typeof patch.visible !== 'boolean') {
      throw createError({ statusCode: 400, statusMessage: 'Choose a visibility value.' })
    }
    changes.identity = patch
  }

  if (menus !== undefined) {
    const { settings } = fields(menus, ['settings'])
    const { translation } = fields(settings, ['translation'])
    if (typeof translation !== 'boolean') {
      throw createError({ statusCode: 400, statusMessage: 'Choose a translation preference.' })
    }
    changes.menus = { settings: { translation } }
  }
  return changes
}

export async function updateKitchen(reference: DocumentReference, transaction: Transaction, input: unknown, signInProvider?: string) {
  const { kitchen } = await readKitchenSettings(reference, transaction)
  const { identity, menus, ...base } = readChanges(input)
  const { currency, visible } = identity ?? {}
  if (currency && kitchen.identity.currency && currency !== kitchen.identity.currency) {
    throw createError({ statusCode: 409, statusMessage: 'Changing a configured Kitchen currency is unavailable.' })
  }
  if (visible && (!signInProvider || signInProvider === 'anonymous')) {
    throw createError({ statusCode: 403, statusMessage: 'Sign in to list published Menus.' })
  }

  const translation = menus?.settings.translation
  transaction.update(reference, {
    ...base,
    ...(currency !== undefined && { 'identity.currency': currency }),
    ...(visible !== undefined && { 'identity.visible': visible }),
    ...(translation !== undefined && { 'menus.translation': translation }),
  })
  return {
    ...kitchen, ...base,
    identity: { ...kitchen.identity, ...identity },
    menus: { settings: { ...kitchen.menus.settings, ...menus?.settings } },
  }
}
