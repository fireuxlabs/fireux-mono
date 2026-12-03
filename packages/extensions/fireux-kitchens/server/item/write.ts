// packages/extensions/fireux-kitchens/server/item/write.ts
import { FieldValue, type DocumentReference, type Transaction } from 'firebase-admin/firestore'
import { createError, type H3Event } from 'h3'
import { isItemCurrency, normalizeItemSellingTerms } from '../../src/runtime/kitchen/utils/item-selling-terms'
import { requireKitchenRead } from '../kitchen/require-read'
import { isKitchenItemKind, projectItem } from './read'

export function isItemEditingAvailable(event: H3Event) {
  const config = useRuntimeConfig(event)
  return config.public.fireux.appId === 'misebox-app' && config.kitchen.scope === 'owned' &&
    config.kitchen.id === '' && config.firebase.projectId === 'demo-misebox' && isProvisioningTarget(event)
}

export async function requireItemWrite(event: H3Event) {
  if (!isItemEditingAvailable(event)) {
    throw createError({ statusCode: 503, statusMessage: 'Item editing requires the Misebox development emulator' })
  }
  const { db, kitchen, uid } = await requireKitchenRead(event)
  return { reference: db.collection('kitchens').doc(kitchen.id), uid }
}

function readInput(input: unknown) {
  if (!input || typeof input !== 'object' || Array.isArray(input) ||
    Object.keys(input).some(key => !['name', 'description', 'item_kind', 'sellingTerms'].includes(key))) {
    throw createError({ statusCode: 400, statusMessage: 'Unsupported Item fields.' })
  }
  if (!Object.keys(input).length) throw createError({ statusCode: 400, statusMessage: 'Provide an Item change.' })
  const { name, description, item_kind, sellingTerms } = input as Record<string, unknown>
  if (name !== undefined && (typeof name !== 'string' || !name.trim())) {
    throw createError({ statusCode: 400, statusMessage: 'Enter an Item name.' })
  }
  if (description !== undefined && typeof description !== 'string') {
    throw createError({ statusCode: 400, statusMessage: 'Enter a description as text.' })
  }
  if (item_kind != null && !isKitchenItemKind(item_kind)) {
    throw createError({ statusCode: 400, statusMessage: 'Choose food, drink or merchandise.' })
  }
  return {
    identity: {
      ...(name !== undefined && { name: name.trim() }),
      ...(description !== undefined && { description: description.trim() }),
    },
    kind: item_kind,
    terms: sellingTerms === undefined ? undefined : readTerms(sellingTerms),
  }
}

function readTerms(input: unknown) {
  if (!input || typeof input !== 'object' || Array.isArray(input) ||
    Object.keys(input).length !== 3 ||
    !['price', 'currency_code', 'choice_groups'].every(key => Object.hasOwn(input, key))) {
    throw createError({ statusCode: 400, statusMessage: 'Provide the complete selling terms.' })
  }
  const terms = input as Record<string, unknown>
  if (terms.currency_code !== null && !isItemCurrency(terms.currency_code)) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a supported currency code such as CHF.' })
  }
  try {
    return normalizeItemSellingTerms(terms)
  } catch (error) {
    throw createError({
      statusCode: 400,
      statusMessage: error instanceof Error ? error.message : 'Review the selling terms.',
    })
  }
}

async function requireOwner(reference: DocumentReference, uid: string, transaction: Transaction) {
  if ((await transaction.get(reference)).get('owner_id') !== uid) {
    throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  }
}

export async function createItem(reference: DocumentReference, uid: string, input: unknown) {
  const { identity: { name, description }, kind, terms } = readInput(input)
  if (!name) throw createError({ statusCode: 400, statusMessage: 'Enter an Item name.' })
  const fields = { name, ...(description && { description }), ...(kind && { item_kind: kind }), ...terms }
  const item = reference.collection('items').doc()
  await reference.firestore.runTransaction(async (transaction) => {
    await requireOwner(reference, uid, transaction)
    transaction.create(item, fields)
  })
  return projectItem(item.id, fields)
}

export async function updateItem(reference: DocumentReference, uid: string, id: string, input: unknown) {
  const { identity, kind, terms } = readInput(input)
  const item = reference.collection('items').doc(id)
  return reference.firestore.runTransaction(async (transaction) => {
    await requireOwner(reference, uid, transaction)
    const existing = await transaction.get(item)
    if (!existing.exists) throw createError({ statusCode: 404, statusMessage: 'Item not found' })
    const kitchenId: unknown = existing.get('kitchen_id')
    if (kitchenId != null && kitchenId !== reference.id) {
      throw createError({ statusCode: 409, statusMessage: 'The stored Item belongs to another Kitchen.' })
    }
    const stored = existing.data() ?? {}
    if (terms && projectItem(id, stored).sellingTermsIssue) {
      throw createError({ statusCode: 409, statusMessage: 'Saved legacy or invalid selling terms need a separate review.' })
    }
    transaction.update(item, {
      ...identity,
      ...(kind !== undefined && { item_kind: kind ?? FieldValue.delete() }),
      ...(terms && {
        choice_groups: terms.choice_groups,
        price: terms.price ?? FieldValue.delete(),
        currency_code: terms.currency_code ?? FieldValue.delete(),
      }),
    })
    return projectItem(id, {
      ...stored,
      ...identity,
      ...(kind !== undefined && { item_kind: kind ?? undefined }),
      ...(terms && { choice_groups: terms.choice_groups, price: terms.price, currency_code: terms.currency_code }),
    })
  })
}
