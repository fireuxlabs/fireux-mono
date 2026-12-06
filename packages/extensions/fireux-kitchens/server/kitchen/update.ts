// packages/extensions/fireux-kitchens/server/kitchen/update.ts
import type { Firestore } from 'firebase-admin/firestore'
import { isCurrency } from 'fireux-core/currency'
import { createError } from 'h3'
import type { KitchenDocument } from './kitchen.model'
import { requireKitchenOwner } from './require-owner'

type KitchenChanges = Partial<Pick<KitchenDocument, 'name' | 'description' | 'slug' | 'currency' | 'visible'>>

function readChanges(input: unknown): KitchenChanges {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw createError({ statusCode: 400, statusMessage: 'Provide Kitchen changes.' })
  }

  const fields = Object.entries(input)
  if (!fields.length || fields.some(([field]) => !['name', 'description', 'slug', 'currency', 'visible'].includes(field))) {
    throw createError({ statusCode: 400, statusMessage: 'Provide supported Kitchen changes.' })
  }

  const { name, description, slug, currency, visible } = input as Record<string, unknown>
  if (name !== undefined && (typeof name !== 'string' || !name.trim() || name.trim().length > 80)) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a kitchen name of up to 80 characters.' })
  }
  if (description !== undefined && (typeof description !== 'string' || description.trim().length > 500)) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a description of up to 500 characters.' })
  }
  if (slug !== undefined && (typeof slug !== 'string' || slug.length > 80 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))) {
    throw createError({ statusCode: 400, statusMessage: 'Use lowercase letters, numbers and hyphens in the slug.' })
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
    ...(typeof slug === 'string' && { slug }),
    ...(typeof currency === 'string' && { currency }),
    ...(typeof visible === 'boolean' && { visible }),
  }
}

export async function updateKitchen(db: Firestore, uid: string, id: string, input: unknown) {
  const changes = readChanges(input)
  const kitchens = db.collection('kitchens')
  const reference = kitchens.doc(id)
  return db.runTransaction(async (transaction) => {
    const existing = await requireKitchenOwner(reference, uid, transaction)

    const currency = existing.get('currency')
    if (changes.currency && isCurrency(currency) && changes.currency !== currency) {
      throw createError({ statusCode: 409, statusMessage: 'Changing a configured Kitchen currency is unavailable.' })
    }

    if (changes.slug && changes.slug !== existing.get('slug')) {
      const matches = await transaction.get(kitchens.where('slug', '==', changes.slug).limit(1))
      if (!matches.empty) throw createError({ statusCode: 409, statusMessage: 'This Kitchen slug is already in use.' })
    }

    transaction.update(reference, changes)
    return changes
  })
}
