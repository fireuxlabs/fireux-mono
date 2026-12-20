// packages/extensions/fireux-kitchens/entities/Menu/server/update/publication.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { Menu } from '../../shared/menu.model'
import { readCustomerItems } from '../public'

export async function publicationChanges(
  transaction: Transaction,
  kitchen: DocumentReference,
  menu: Menu,
  input: Record<string, unknown>,
  currency: string | undefined,
  signInProvider?: string,
) {
  if (Object.keys(input).length !== 1) {
    throw createError({ statusCode: 400, statusMessage: 'Provide only the publication action.' })
  }
  const published = input.action === 'publish'
  if (published && (!signInProvider || signInProvider === 'anonymous')) {
    throw createError({ statusCode: 403, statusMessage: 'Sign in before publishing.' })
  }
  if (published && !menu.items.length) {
    throw createError({ statusCode: 409, statusMessage: 'Add an Item before publishing.' })
  }
  if (published) {
    const items = await readCustomerItems(transaction, kitchen, menu, currency)
    if (!items) throw createError({ statusCode: 409, statusMessage: 'Check the Menu Items and Kitchen currency.' })
  }
  return { published }
}
