// packages/extensions/fireux-kitchens/entities/Menu/server/update/publication.ts
import type { DocumentSnapshot, QueryDocumentSnapshot, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { projectKitchen } from '../../../Kitchen/server/read'
import type { Menu } from '../../shared/menu.model'
import { readCustomerItems } from '../public'

export async function publicationChanges(
  transaction: Transaction,
  kitchen: DocumentSnapshot,
  menu: Menu,
  input: Record<string, unknown>,
  signInProvider?: string,
  matches?: Map<string, QueryDocumentSnapshot>,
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
    const venue = projectKitchen(kitchen)
    if (!venue) throw createError({ statusCode: 404, statusMessage: 'Kitchen not found.' })
    const items = await readCustomerItems(transaction, kitchen.ref, menu, venue.currency, matches)
    if (!items) throw createError({ statusCode: 409, statusMessage: 'Check the Menu Items and Kitchen currency.' })
  }
  return { public_menu_enabled: published }
}
